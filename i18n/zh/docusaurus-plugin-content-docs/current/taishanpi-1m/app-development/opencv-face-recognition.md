---
title: OpenCV 人脸识别编译环境
sidebar_label: OpenCV 人脸识别
description: 为 TaishanPi 1M 的 Buildroot 镜像交叉编译带 opencv_contrib face 模块的 OpenCV。
---

# OpenCV 人脸识别编译环境 {#opencv-face-recognition-build-environment}

适用于：使用 Buildroot 的 LCKFB Linux SDK，编译主机为 Ubuntu 18.04 虚拟机。来源：LCKFB wiki [OpenCV人脸识别](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-opencv-face-recognition.html)。

由 Khalilduboa 贡献到 LCKFB wiki。

本页介绍在 JLCLab TaishanPi 1M 上做人脸识别项目的环境部分，项目代码没有公开。Buildroot 可以把 OpenCV 编进镜像，但不包含人脸识别需要的 `opencv_contrib`，所以改为带 contrib 模块交叉编译 OpenCV。

## 编译 OpenCV {#build-opencv}

下载需要的 OpenCV 版本和对应的 `opencv_contrib` 模块。wiki 使用的是 [OpenCV 4.5.2](https://opencv.org/releases/) 和 [opencv_contrib](https://github.com/opencv/opencv_contrib)。

在虚拟机中用 CMake GUI 编译。安装并检查：

- `sudo apt install cmake-gui`
- `cmake-gui --version`

在 CMake GUI 中设置源码目录和二进制目录（生成 `Makefile` 的位置），然后设置：

1. **Add Entry**：`NAME=CMAKE_AR`，`Type=FILEPATH`，`Value= /home/book/Release/buildroot/output/rockchip_rk3566/host/bin/aarch64-buildroot-linux-gnu-ar`。Value 要按自己的机器查找。使用 TaishanPi 的 Buildroot SDK 时，它在 Buildroot 输出的 `host` 目录下，该目录存放主机工具和交叉编译器。其他系统要找到对应的交叉编译器。
2. **Configure**：选择 OpenCV 源码 `platforms/linux` 中自带的工具链文件（wiki 中为 aarch64）。
3. **CMAKE_INSTALL_PREFIX**：编译后 OpenCV 库的安装位置，记下来。
4. **WITH_GTK_2_X**：选中。
5. **BUILD_SHARED_LIBS**：选中为动态库，不选为静态库。
6. **BUILD_opencv_world**：把所有模块编进一个库，可选，选上更方便。
7. **WITH_V4L**：选中，摄像头需要。
8. **MODULES_PATH**：额外的模块。人脸识别项目选择 `opencv_contrib/module/face`。
9. **make**：点 Generate，然后在生成目录下 `make`。`make -j8` 大约要半小时。最后 `make install`。

## 使用 {#use-the-library}

wiki 的项目是 Qt 程序（见 [TaishanPi 1M 上的 Qt5](./qt5.md)，用 Buildroot 更方便）。qmake 在同一个 Buildroot 路径下：

`/home/book/Release/buildroot/output/rockchip_rk3566/host/bin/qmake`

用 `sudo {qmake_path} ./*.pro` 生成 Makefile。在 `.pro` 文件中添加 OpenCV 路径，按自己的路径修改。wiki 原文如下：

```
LIBS += -L/home/book/for_arm/opencv4-arm/lib -lopencv_world \

INCLUDEPATH += />home/book/for_arm/opencv4-arm/include/opencv4
INCLUDEPATH += /home/book/for_arm/opencv4-arm/include/opencv4/opencv2
```

不使用 world 库时，要自己逐个链接需要的 OpenCV 库。

## 测试 {#test}

项目依赖 `libopencv_world.so`、`libopencv_world.so.405` 和 `libopencv_world.so.4.5.5` 三个库（按 wiki 原文），要拷到板子的 `/lib` 下才能运行。

## Buildroot 上的 Wi-Fi {#wi-fi-on-buildroot}

Buildroot 通过脚本 `wifi_start.sh` 启动 Wi-Fi。可以在编译前修改 `/buildroot/output/rockchip_rk3566/target/etc/wpa_supplicant.con` 中的 Wi-Fi 名称和密码。板上的 `/usr/bin/wifi_start.sh`：

```
#!/bin/sh
WIFISSID=$1
WIFIPWD=$2
CONF=/tmp/wpa_supplicant.conf

cp /etc/wpa_supplicant.conf /tmp/
echo "connect to WiFi ssid: $WIFISSID, Passwd: $WIFIPWD"
sed -i "s/SSID/$WIFISSID/g" $CONF
sed -i "s/PASSWORD/$WIFIPWD/g" $CONF
killall wpa_supplicant
sleep 1
wpa_supplicant -B -i wlan0 -c $CONF
```

脚本会复制 `/etc/wpa_supplicant.conf`：

```
cp /etc/wpa_supplicant.conf /tmp/
```

所以直接修改板上的 `/etc/wpa_supplicant.conf` 就能更换网络。
