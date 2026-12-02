---
title: "OpenCV 人脸识别：Haar 级联 + LBPH"
sidebar_label: 人脸识别（Haar + LBPH）
description: 在 TaishanPi 1M 上用 OpenCV Haar 级联和 LBPH 实现的 Qt 人脸识别应用，以及交叉编译 Qt 和 OpenCV 的步骤。
---

# OpenCV 人脸识别：Haar 级联 + LBPH {#opencv-face-recognition-haar-cascade-and-lbph}

适用于：LCKFB 官方 Buildroot 镜像（快速使用也支持 Ubuntu；作者未能在 Debian 上运行），编译主机为 Ubuntu 22.04。未在 Armbian 上公开测试。来源：LCKFB wiki [OpenCV人脸识别:Haar级联+LPBH](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-opencv-face-recognition-haar-lpbh.html)。

由 光阴似健 贡献到 LCKFB wiki。

应用用 OpenCV 的 Haar 级联分类器检测人脸，用 contrib 模块中的 LBPH 算法提取人脸特征（wiki 写作"LPBH"），数据保存在 SQLite3 数据库中，还可以把打卡记录导出为 CSV 表格。只用 CPU 运行，没有活体检测。

步骤：

1. 在 Ubuntu 上安装 Qt 5.12.12、OpenCV 和 contrib 模块，代码在 Ubuntu 上也能编译。
2. 编译配置好 MIPI 屏幕的 Linux 系统，烧录到 JLCLab TaishanPi 1M。
3. 为 RK3566 交叉编译 Qt 5.12.12、OpenCV 和 contrib 模块。
4. 用交叉编译出的库配置 Qt Creator，把应用编译为 ARM 程序，再把库和应用通过 U 盘、NFS 等拷到板上。
5. 启动应用，配置环境。

**开发环境：** Ubuntu 22.04、GCC 9、Qt 5.12.12、OpenCV 4.6、交叉编译器 Linaro GCC 7.5。
**硬件：** TaishanPi 1M 2 GB + 16 GB、UVC 摄像头、1280 x 800 屏幕、U 盘。

文件：[https://gitee.com/LJ96324/rk3566.git](https://gitee.com/LJ96324/rk3566.git)。其中的 `face-test` 程序是优化后的版本，公开的源码是未优化的版本。

## 在 Ubuntu 上安装 Qt、OpenCV 和 contrib {#qt-opencv-and-contrib-on-ubuntu}

只有要修改代码时才需要；否则直接用提供的 `face-test` 程序。Qt 安装见 [https://blog.csdn.net/dengjin20104042056/article/details/131705766](https://blog.csdn.net/dengjin20104042056/article/details/131705766)。

OpenCV 和 contrib 模块参考 [https://blog.csdn.net/qq_19449259/article/details/127701812](https://blog.csdn.net/qq_19449259/article/details/127701812) 和 [https://blog.csdn.net/qq_26943851/article/details/104434130](https://blog.csdn.net/qq_26943851/article/details/104434130)（里面有源码下载链接），或按下面的简要步骤：

- `sudo apt install cmake-qt-gui`
- `sudo apt install mingw-w64`
- `sudo apt install cmake`
- `sudo apt install build-essential libgtk2.0-dev libavcodec-dev libavformat-dev libjpeg.dev libtiff4.dev libswscale-dev libjasper-dev`
- `sudo apt install git`

然后创建 build 目录（wiki 中为 **mkdir bulid**），在其中打开终端运行 **cmake-gui**，默认选择 Makefile 生成器。搜索 `opencv_extra_modules_path`，设为 contrib 的 `modules` 目录。默认安装到 `/usr` 下；需要时可以修改（搜索 `install`），但 Qt `.pro` 文件中的 OpenCV 头文件和库路径也要相应修改。点 Configure、Generate，然后用 `sudo make -j12` 编译、`sudo make install` 安装。这一套是给 PC 用的。

## 编译并烧录系统 {#build-and-flash-the-system}

按[小手机项目](./projects/linux-phone/index.md)的教程修改屏幕设备树，编译并烧录。作者使用的是 Buildroot。

## 交叉编译 Qt、OpenCV 和 contrib {#cross-compile-qt-opencv-and-contrib}

也可以直接下载编译好的文件（见[快速使用](#quick-start)）。

Qt 见 [TaishanPi 1M 上的 Qt5](./qt5.md)。

OpenCV：清空 OpenCV 的 build 目录，重新运行 cmake-gui。这次选择自定义交叉编译器，选中已安装的交叉编译器（见 Qt 教程）。同样设置 contrib 的 `modules` 目录。必须修改安装目录，否则 ARM 版会覆盖之前安装的 x86 库，代码在 Ubuntu 上就无法运行。Configure、Generate，然后 `make -j12`、`make install`（不涉及根目录下的文件时不需要 `sudo`）。用 `file` 确认库是 ARM aarch64 的。

:::note
交叉编译 OpenCV 可能出现 **#define _FILE_OFFSET_BITS 64** 报错，以及 ``../../lib/libopencv_imgcodecs.so: undefined reference to `png_do_expand_palette_rgb8_neon'`` 报错。解决方法见 [https://blog.csdn.net/amxld/article/details/111565705](https://blog.csdn.net/amxld/article/details/111565705) 和 [https://blog.csdn.net/u010571709/article/details/122103591](https://blog.csdn.net/u010571709/article/details/122103591)。
:::

## 编译应用并拷到板上 {#build-the-application}

1. 把交叉编译的 OpenCV 解压到 `/opt/arm-opencv`。
2. 把交叉编译的 Qt（作者的压缩包或自己编译的）解压到 `/opt/arm-qt5.12.12`，没有就创建该目录。Qt 的交叉编译文件带有路径编码，放在其他路径无法使用。
3. 在 Qt Creator 中配置交叉编译工具链：先添加 qmake 和编译器，再添加套件（kit）。以后写其他 Qt 程序也能直接用。
4. 导入项目并编译。
5. 把 Qt 和 OpenCV 文件夹拷到板子的 `/opt`，把字体压缩包拷到 `/usr/share` 下解压。

## 启动应用 {#start-the-application}

**摄像头。** 一开始应用无法打开摄像头。删除板上自带的 video 节点，插入 UVC 摄像头后会显示 `video9`、`video10`，把它们链接到 `video0`、`video1`：

```
rm -rf /dev/video\*

ln -s /dev/video9 /dev/video0

ln -s /dev/video10 /dev/video1
```

按 wiki 原文，`\*` 被转义，shell 只会匹配名为 `video*` 的文件；要删除所有 video 节点，`*` 不能转义。

**字体和库。** 执行 `vi /etc/profile`，在末尾添加以下内容，然后 `source` 或重启：

```
export QT_DIR=/opt/arm-qt5.12.12
export PATH=$QT_DIR/bin:$PATH
export LD_LIBRARY_PATH=$QT_DIR/lib:$LD_LIBRARY_PATH
export QT_QPA_PLATFORM=linuxfb
export QT_PLUGIN_PATH=$QT_DIR/plugins
export QT_QPA_FONTDIR=/usr/share/fonts/truetype/arphic/
```

用 `./face-test` 运行应用。

## 快速使用 {#quick-start}

1. 烧录 Buildroot 或 Ubuntu。Ubuntu 上要杀掉系统桌面程序，否则会闪屏。作者未能在 Debian 上运行。
2. 从 [https://gitee.com/LJ96324/rk3566](https://gitee.com/LJ96324/rk3566) 下载四个文件。把 **arm-qt5.tar.gz** 和 **arm-opencv.tar.gz** 解压到 `/opt/`，**fonts.tar.gz** 解压到 **usr/share/**。解压命令：`gzip -d xxx.tar.gz tar -xavf xxx.tar`。
3. 按[启动应用](#start-the-application)配置环境后运行。
