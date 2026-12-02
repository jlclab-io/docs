---
title: Add FFmpeg to the Buildroot image
sidebar_label: FFmpeg on Buildroot
description: Cross-compile x264 and Rockchip's FFmpeg fork and install them on the TaishanPi 1M Buildroot image.
---

# Add FFmpeg to the Buildroot image

Applies to: the LCKFB vendor Buildroot image, with an Ubuntu 18.04.6 PC or virtual machine as the build host. Not tested on Armbian, Debian or Ubuntu; the step that copies files to the board differs there. From the LCKFB wiki: [Adding FFmpeg to Buildroot](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/buildroot-add-ffmpeg.html).

## 1. Flash the image {#flash-the-image}

Flash a Buildroot image from the LCKFB cloud drive (see [Downloads](../downloads.md)); the wiki uses the Buildroot HDMI image. See [Install a system](../getting-started/install-system.md) for flashing.

## 2. Set up the cross compiler {#set-up-the-cross-compiler}

Install the cross compiler as in [Qt5: install the cross compiler](./qt5.md#install-the-cross-compiler). Then run:

```
aarch64-linux-gnu-gcc -v
```

Note the toolchain path in the output (`/opt/gcc-aarch64-linux-gnu/bin` with that guide); the build scripts below need it.

## 3. Cross-compile {#cross-compile}

### Download the x264 source {#download-the-x264-source}

Download from [https://www.videolan.org/developers/x264.html](https://www.videolan.org/developers/x264.html), or (recommended) clone it:

```
git clone https://code.videolan.org/videolan/x264.git
```

### Cross-compile x264 {#cross-compile-x264}

```
cd x264/
```

Create a folder for the installed files:

```
mkdir x264build
```

Create and edit a build script:

```
touch autoConfig.sh
```

```
gedit autoConfig.sh
```

Content of `autoConfig.sh`. `TOOLCHAIN_DIR` is the toolchain path noted in step 2:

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

Save and close the file. Make the script executable and run it:

```
chmod +x autoConfig.sh
```

```
./autoConfig.sh
```

The installed files are in `x264/x264build`. Get its absolute path and note it; the FFmpeg build needs it. It differs on every machine:

```
pwd
```

### Download Rockchip's FFmpeg source {#download-rockchips-ffmpeg-source}

Go back to the parent directory of `x264` and clone ffmpeg-rockchip:

```
git clone https://gitclone.com/github.com/nyanmisaka/ffmpeg-rockchip.git
```

### Cross-compile FFmpeg {#cross-compile-ffmpeg}

```
cd ffmpeg-rockchip
```

Create a folder for the installed files:

```
mkdir ffmpeg_rk_build
```

Create and edit a build script:

```
touch autoConfig.sh
```

```
gedit autoConfig.sh
```

Content of `autoConfig.sh`. Set `X264_BUILD_DIR` to the path printed by `pwd` above; it is different on every machine:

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

Save, make it executable and run it:

```
chmod +x autoConfig.sh
```

```
./autoConfig.sh
```

The installed files are in `ffmpeg_rk_build`:

```
cd ./ffmpeg_rk_build/
```

## 4. Copy x264 and FFmpeg to the board {#copy-to-the-board}

Use any transfer method; the wiki uses a USB drive.

- Copy everything in **/x264/x264build/bin** to **/usr/bin/** on the board.
- Copy everything in **/x264/x264build/lib** to **/usr/lib/** on the board.
- Copy everything in **/ffmpeg-rockchip/ffmpeg_rk_build/bin** to **/usr/bin/** on the board.
- Copy everything in **/ffmpeg-rockchip/ffmpeg_rk_build/lib** to **/usr/lib/** on the board.

## 5. Test {#test}

### x264 {#x264}

```
x264 --help
```

### FFmpeg {#ffmpeg}

Show the version:

```
ffmpeg -version
```

### Record a video {#record-a-video}

Software encoding is slow, so the format is limited. This records 5 seconds:

```
ffmpeg -f v4l2 -i /dev/video0 -vf scale=960:540 -c:v libx264 -preset ultrafast -tune zerolatency -crf 30 -b:v 50k -r 15 -t 5 output.mp4
```

- `-f v4l2`: read the input with Video for Linux 2.
- `-i /dev/video0`: the input device, usually a USB or on-board camera.
- `-vf scale=960:540`: scale the video to 960 x 540.
- `-c:v libx264`: encode with libx264 (H.264).
- `-preset ultrafast`: fastest encoding, lower compression efficiency.
- `-tune zerolatency`: tune for low latency.
- `-crf 30`: constant rate factor; lower is better quality and larger files. 30 trades quality for size and encoding time.
- `-b:v 50k`: maximum average video bit rate, 50 kbit/s.
- `-r 15`: 15 frames per second.
- `-t 5`: 5 seconds long.
- `output.mp4`: the output file.

`output.mp4` plays on a PC. With a screen on the board (HDMI in the wiki), play it on the board:

```
gst-launch-1.0 filesrc location=output.mp4 ! decodebin ! autovideosink
```
