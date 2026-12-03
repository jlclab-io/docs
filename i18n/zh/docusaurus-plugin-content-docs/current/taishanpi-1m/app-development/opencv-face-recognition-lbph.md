---
title: OpenCV 人脸识别（Haar 级联）
sidebar_label: 人脸识别（Haar）
description: 在 TaishanPi 1M 上用 OpenCV Haar 级联实现的 Qt 人脸识别应用，以及交叉编译 Qt 和 OpenCV 的步骤。
---

# OpenCV 人脸识别（Haar 级联） {#opencv-face-recognition-with-haar-cascades}

**适用于：** LCKFB Buildroot 镜像，编译主机为 Ubuntu 22.04；未在 Armbian 上测试 · **来源：** [LCKFB wiki：OpenCV人脸识别（Haar级联）](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-opencv-face-recognition-haar-lpbh.html)

由 光阴似健 贡献到 LCKFB wiki。

应用用 OpenCV 的 Haar 级联分类器检测人脸，用 OpenCV contrib 模块中的算法提取人脸特征，数据保存在 SQLite3 数据库中，还可以把打卡记录导出为 CSV 表格。只用 CPU 运行，没有活体检测。

作者把应用源码和编译好的文件发布在 Gitee 上，该仓库现已无法访问。本页保留环境部分的步骤：

1. 在 Ubuntu 上安装 Qt 5.12.12、OpenCV 和 contrib 模块。
2. 编译配置好 MIPI 屏幕的 Linux 系统，烧录到 JLCLab TaishanPi 1M。
3. 为 RK3566 交叉编译 Qt 5.12.12、OpenCV 和 contrib 模块。
4. 用交叉编译出的库配置 Qt Creator，再把库通过 U 盘、NFS 等拷到板上。
5. 在板上配置环境。

**开发环境：** Ubuntu 22.04、GCC 9、Qt 5.12.12、OpenCV 4.6、交叉编译器 Linaro GCC 7.5。
**硬件：** TaishanPi 1M 2 GB + 16 GB、UVC 摄像头、1280 x 800 屏幕、U 盘。

## 在 Ubuntu 上安装 Qt、OpenCV 和 contrib {#qt-opencv-and-contrib-on-ubuntu}

Qt 安装见 [https://blog.csdn.net/dengjin20104042056/article/details/131705766](https://blog.csdn.net/dengjin20104042056/article/details/131705766)。

OpenCV 和 contrib 模块参考 [https://blog.csdn.net/qq_19449259/article/details/127701812](https://blog.csdn.net/qq_19449259/article/details/127701812) 和 [https://blog.csdn.net/qq_26943851/article/details/104434130](https://blog.csdn.net/qq_26943851/article/details/104434130)（里面有源码下载链接），或按下面的简要步骤（其他编译依赖按上述文章安装）：

- `sudo apt install cmake-qt-gui`
- `sudo apt install mingw-w64`
- `sudo apt install cmake`
- `sudo apt install git`

然后创建 build 目录，在其中打开终端运行 **cmake-gui**，默认选择 Makefile 生成器。搜索 `opencv_extra_modules_path`，设为 contrib 的 `modules` 目录。默认安装到 `/usr` 下；需要时可以修改（搜索 `install`），但 Qt `.pro` 文件中的 OpenCV 头文件和库路径也要相应修改。点 Configure、Generate，然后用 `sudo make -j12` 编译、`sudo make install` 安装。这一套是给 PC 用的。

## 编译并烧录系统 {#build-and-flash-the-system}

按[小手机项目](./projects/linux-phone/index.md)的教程修改屏幕设备树，编译并烧录。作者使用的是 Buildroot。

## 交叉编译 Qt、OpenCV 和 contrib {#cross-compile-qt-opencv-and-contrib}

Qt 见 [TaishanPi 1M 上的 Qt5](./qt5.md)。

OpenCV：清空 OpenCV 的 build 目录，重新运行 cmake-gui。这次选择自定义交叉编译器，选中已安装的交叉编译器（见 Qt 教程）。同样设置 contrib 的 `modules` 目录。必须修改安装目录，否则 ARM 版会覆盖之前安装的 x86 库，代码在 Ubuntu 上就无法运行。Configure、Generate，然后 `make -j12`、`make install`（不涉及根目录下的文件时不需要 `sudo`）。用 `file` 确认库是 ARM aarch64 的。

:::note
交叉编译 OpenCV 可能出现 **#define _FILE_OFFSET_BITS 64** 报错，以及 ``../../lib/libopencv_imgcodecs.so: undefined reference to `png_do_expand_palette_rgb8_neon'`` 报错。解决方法见 [https://blog.csdn.net/amxld/article/details/111565705](https://blog.csdn.net/amxld/article/details/111565705) 和 [https://blog.csdn.net/u010571709/article/details/122103591](https://blog.csdn.net/u010571709/article/details/122103591)。
:::

## 配置 Qt Creator 并拷贝库 {#build-the-application}

1. 把交叉编译的 OpenCV 解压到 `/opt/arm-opencv`。
2. 把交叉编译的 Qt 解压到 `/opt/arm-qt5.12.12`，没有就创建该目录。Qt 的交叉编译文件带有路径编码，放在其他路径无法使用。
3. 在 Qt Creator 中配置交叉编译工具链：先添加 qmake 和编译器，再添加套件（kit）。以后写其他 Qt 程序也能直接用。
4. 把 Qt 和 OpenCV 文件夹拷到板子的 `/opt`。

## 配置板上环境 {#start-the-application}

**摄像头。** 一开始应用无法打开摄像头。删除板上自带的 video 节点，插入 UVC 摄像头后会显示 `video9`、`video10`，把它们链接到 `video0`、`video1`：

```
rm -rf /dev/video*

ln -s /dev/video9 /dev/video0

ln -s /dev/video10 /dev/video1
```

**字体和库。** 执行 `vi /etc/profile`，在末尾添加以下内容，然后 `source` 或重启：

```
export QT_DIR=/opt/arm-qt5.12.12
export PATH=$QT_DIR/bin:$PATH
export LD_LIBRARY_PATH=$QT_DIR/lib:$LD_LIBRARY_PATH
export QT_QPA_PLATFORM=linuxfb
export QT_PLUGIN_PATH=$QT_DIR/plugins
export QT_QPA_FONTDIR=/usr/share/fonts/truetype/arphic/
```
