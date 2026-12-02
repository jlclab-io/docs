---
title: 在 Buildroot 镜像中添加 FFmpeg
sidebar_label: Buildroot 添加 FFmpeg
description: 交叉编译 x264 和 Rockchip 版 FFmpeg，并安装到 TaishanPi 1M 的 Buildroot 镜像。
---

# 在 Buildroot 镜像中添加 FFmpeg {#add-ffmpeg-to-the-buildroot-image}

适用于：LCKFB 官方 Buildroot 镜像，编译主机为 Ubuntu 18.04.6 PC 或虚拟机。未在 Armbian、Debian、Ubuntu 上公开测试，在这些系统上拷贝文件到板子的步骤会有所不同。来源：LCKFB wiki [Buildroot添加ffmpeg](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/buildroot-add-ffmpeg.html)。

## 1. 烧录镜像 {#flash-the-image}

烧录 LCKFB 网盘中的 Buildroot 镜像（见[下载](../downloads.md)），wiki 使用的是 Buildroot HDMI 镜像。烧录方法见[安装系统](../getting-started/install-system.md)。

## 2. 配置交叉编译环境 {#set-up-the-cross-compiler}

按 [Qt5：安装交叉编译器](./qt5.md#install-the-cross-compiler) 安装交叉编译器，然后执行：

```
aarch64-linux-gnu-gcc -v
```

记下输出中的工具链路径（按该教程安装时为 `/opt/gcc-aarch64-linux-gnu/bin`），后面的编译脚本要用。

## 3. 交叉编译 {#cross-compile}

### 下载 x264 源码 {#download-the-x264-source}

从 [https://www.videolan.org/developers/x264.html](https://www.videolan.org/developers/x264.html) 下载，或者（推荐）用 git 拉取：

```
git clone https://code.videolan.org/videolan/x264.git
```

### 交叉编译 x264 {#cross-compile-x264}

```
cd x264/
```

创建存放安装文件的文件夹：

```
mkdir x264build
```

创建并编辑编译脚本：

```
touch autoConfig.sh
```

```
gedit autoConfig.sh
```

`autoConfig.sh` 内容如下，`TOOLCHAIN_DIR` 是第 2 步记下的工具链路径：

```
#!/bin/bash

# 定义变量
# 设置x264的安装位置
PREFIX="./x264build"

# 交叉编译器bin路径,使用aarch64-linux-gnu-gcc -v命令查看
TOOLCHAIN_DIR="/opt/gcc-aarch64-linux-gnu/bin"

# 工具链前缀，用于指定交叉编译工具的路径
TOOLCHAIN="$TOOLCHAIN_DIR/aarch64-linux-gnu-"

# 运行 configure 脚本
echo "正在配置 x264..."
./configure \
  --prefix=$PREFIX \
  --disable-asm \
  --enable-shared \
  --enable-static \
  --host=aarch64-linux-gnu \
  --cross-prefix=$TOOLCHAIN \
  --enable-pic

# 检查 configure 的返回状态
if [ $? -ne 0 ]; then
  echo "错误：配置 x264 失败。"
  exit 1
else
  echo "配置成功。"
fi

# 编译 x264
echo "正在编译 x264..."
# 使用 nproc 获取处理器核心数，以确定并行编译的进程数
make -j$(nproc)

# 检查编译的返回状态
if [ $? -ne 0 ]; then
  echo "错误：编译 x264 失败。"
  exit 1
else
  echo "编译成功。"
fi

# 安装 x264
echo "正在安装 x264..."
make install

# 检查安装的返回状态
if [ $? -ne 0 ]; then
  echo "错误：安装 x264 失败。"
  exit 1
else
  echo "安装成功。"
fi

# 清理构建目录
echo "正在清理..."
make clean

# 检查清理的返回状态
if [ $? -ne 0 ]; then
  echo "警告：清理构建目录失败。"
else
  echo "构建过程完成。"
fi

# 脚本正常退出
exit 0
```

保存并关闭文件。加执行权限并运行：

```
chmod +x autoConfig.sh
```

```
./autoConfig.sh
```

安装后的文件在 `x264/x264build` 中。获取它的绝对路径并记下，编译 FFmpeg 时要用。每台机器的路径都不同：

```
pwd
```

### 下载 Rockchip 版 FFmpeg 源码 {#download-rockchips-ffmpeg-source}

回到 `x264` 的上层目录，拉取 ffmpeg-rockchip：

```
git clone https://gitclone.com/github.com/nyanmisaka/ffmpeg-rockchip.git
```

### 交叉编译 FFmpeg {#cross-compile-ffmpeg}

```
cd ffmpeg-rockchip
```

创建存放安装文件的文件夹：

```
mkdir ffmpeg_rk_build
```

创建并编辑编译脚本：

```
touch autoConfig.sh
```

```
gedit autoConfig.sh
```

`autoConfig.sh` 内容如下。`X264_BUILD_DIR` 一定要改成上面 `pwd` 输出的路径，每台机器都不一样：

```
# 定义前缀目录
PREFIX="./ffmpeg_rk_build"

# x264安装目录的绝对路径
X264_BUILD_DIR="/home/lipeng/share/TaiShanPai/x264/x264build"

# x264安装目录中include目录绝对路径
X264_INCLUDE_DIR="$X264_BUILD_DIR/include"
# x264安装目录中lib目录绝对路径
X264_LIB_DIR="$X264_BUILD_DIR/lib"

# 设置 PKG_CONFIG_PATH 环境变量
export PKG_CONFIG_PATH=$X264_LIB_DIR/pkgconfig:$PKG_CONFIG_PATH

echo "配置环境变量："
echo "export PKG_CONFIG_PATH=$X264_LIB_DIR/pkgconfig:$PKG_CONFIG_PATH"

echo "正在配置./configure..."

./configure \
        --prefix=$PREFIX \
        --enable-shared \
        --disable-static \
        --enable-cross-compile \
        --arch=arm64 \
        --disable-stripping \
        --target-os=linux \
        --cc=aarch64-linux-gnu-gcc \
        --enable-libx264 \
        --extra-cflags=-I$X264_INCLUDE_DIR \
        --extra-ldflags=-L$X264_LIB_DIR \
        --pkg-config-flags="--static" \
        --extra-libs="-lpthread -lm" \
        --enable-gpl \
        --enable-pic \
        --enable-nonfree \
        --enable-pthreads

# 检查 ./configure 是否成功
if [ $? -eq 0 ]; then
    echo "./configure配置成功！"
else
    echo "./configure配置失败！请检查您的环境！！！"
fi

# 运行 make
echo "正在编译 ffmpeg-rockchip..."
# 使用 nproc 获取处理器核心数，以确定并行编译的进程数
make -j$(nproc)

if [ $? -eq 0 ]; then
    echo "Make成功！！！"
else
    echo "Make失败！！请检查错误信息，清除错误之后再次尝试！！"
    exit 1
fi

# 运行 make install
echo "正在安装 ffmpeg-rockchip..."

make install

if [ $? -eq 0 ]; then
    echo "Make intall 安装成功！！！！"
        echo "============================================="
        echo "ffmpeg_rk 被安装在$PREFIX!"
        echo "============================================="
else
    echo "Make install 安装失败！！请检查错误信息，清除错误之后再次尝试！！"
    exit 1
fi

# 清理构建目录
echo "正在清理..."
make clean

# 检查清理的返回状态
if [ $? -ne 0 ]; then
  echo "警告：清理构建目录失败。"
else
  echo "构建过程完成。"
fi

# 脚本正常退出
exit 0
```

保存，加执行权限并运行：

```
chmod +x autoConfig.sh
```

```
./autoConfig.sh
```

安装后的文件在 `ffmpeg_rk_build` 中：

```
cd ./ffmpeg_rk_build/
```

## 4. 拷贝 x264 和 FFmpeg 到板上 {#copy-to-the-board}

传输方式不限，wiki 使用 U 盘。

- 把 **/x264/x264build/bin** 中的所有内容复制到板子的 **/usr/bin/**。
- 把 **/x264/x264build/lib** 中的所有内容复制到板子的 **/usr/lib/**。
- 把 **/ffmpeg-rockchip/ffmpeg_rk_build/bin** 中的所有内容复制到板子的 **/usr/bin/**。
- 把 **/ffmpeg-rockchip/ffmpeg_rk_build/lib** 中的所有内容复制到板子的 **/usr/lib/**。

## 5. 测试 {#test}

### x264 {#x264}

```
x264 --help
```

### FFmpeg {#ffmpeg}

查看版本：

```
ffmpeg -version
```

### 录制视频 {#record-a-video}

软件编码性能不够，所以限制了格式。下面录制 5 秒视频：

```
ffmpeg -f v4l2 -i /dev/video0 -vf scale=960:540 -c:v libx264 -preset ultrafast -tune zerolatency -crf 30 -b:v 50k -r 15 -t 5 output.mp4
```

- `-f v4l2`：以 Video for Linux 2 格式读取输入。
- `-i /dev/video0`：输入设备，通常是 USB 摄像头或板载摄像头。
- `-vf scale=960:540`：把视频缩放到 960 x 540。
- `-c:v libx264`：用 libx264（H.264）编码。
- `-preset ultrafast`：编码最快，压缩效率较低。
- `-tune zerolatency`：针对低延迟优化。
- `-crf 30`：恒定速率因子，数值越低质量越好、文件越大。30 牺牲质量换取更小的文件和更短的编码时间。
- `-b:v 50k`：视频最大平均码率 50 kbit/s。
- `-r 15`：每秒 15 帧。
- `-t 5`：时长 5 秒。
- `output.mp4`：输出文件。

`output.mp4` 可以在 PC 上播放。板子接了屏幕时（wiki 中为 HDMI），可以直接在板上播放：

```
gst-launch-1.0 filesrc location=output.mp4 ! decodebin ! autovideosink
```
