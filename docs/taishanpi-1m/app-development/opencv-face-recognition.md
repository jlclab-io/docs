---
title: OpenCV face recognition build environment
sidebar_label: OpenCV face recognition
description: Cross-compile OpenCV with the opencv_contrib face module for the TaishanPi 1M Buildroot image.
---

# OpenCV face recognition build environment

Applies to: the LCKFB Linux SDK with Buildroot, with an Ubuntu 18.04 virtual machine as the build host. From the LCKFB wiki: [OpenCV face recognition](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-opencv-face-recognition.html).

Contributed to the LCKFB wiki by Khalilduboa.

This page covers the environment of a face recognition project on the JLCLab TaishanPi 1M; the project code is not published. Buildroot can build OpenCV into the image, but it does not include `opencv_contrib`, which face recognition needs. So OpenCV is cross-compiled with the contrib modules instead.

## Build OpenCV {#build-opencv}

Download the OpenCV release and the matching `opencv_contrib` modules. The wiki used [OpenCV 4.5.2](https://opencv.org/releases/) and [opencv_contrib](https://github.com/opencv/opencv_contrib).

Build in the virtual machine with the CMake GUI. Install and check it:

- `sudo apt install cmake-gui`
- `cmake-gui --version`

In the CMake GUI, set the source directory and the build directory (where the `Makefile` is generated). Then set:

1. **Add Entry**: `NAME=CMAKE_AR`, `Type=FILEPATH`, `Value= /home/book/Release/buildroot/output/rockchip_rk3566/host/bin/aarch64-buildroot-linux-gnu-ar`. Find the value on your own machine. With the TaishanPi Buildroot SDK it is in the `host` directory of the Buildroot output, which holds the host tools and the cross compiler. With another system, use its matching cross compiler.
2. **Configure**: choose the toolchain file that OpenCV ships in `platforms/linux` of the source (aarch64 in the wiki).
3. **CMAKE_INSTALL_PREFIX**: where the compiled library is installed. Note it.
4. **WITH_GTK_2_X**: enable.
5. **BUILD_SHARED_LIBS**: enabled builds shared libraries, disabled builds static libraries.
6. **BUILD_opencv_world**: builds all modules into one library; optional but convenient.
7. **WITH_V4L**: enable, for the camera.
8. **MODULES_PATH**: the extra modules. For face recognition the wiki uses `opencv_contrib/module/face`.
9. **make**: Generate, then run `make` in the build directory. With `make -j8` it takes about half an hour. Finish with `make install`.

## Use the library {#use-the-library}

The wiki's project is a Qt application (see [Qt5 on the TaishanPi 1M](./qt5.md); with Buildroot it is simpler). Its qmake is in the same Buildroot path:

`/home/book/Release/buildroot/output/rockchip_rk3566/host/bin/qmake`

Generate the Makefile with `sudo {qmake_path} ./*.pro`. Add the OpenCV paths to the `.pro` file, adjusted to your paths. As given in the wiki:

```
LIBS += -L/home/book/for_arm/opencv4-arm/lib -lopencv_world \

INCLUDEPATH += />home/book/for_arm/opencv4-arm/include/opencv4
INCLUDEPATH += /home/book/for_arm/opencv4-arm/include/opencv4/opencv2
```

Without the world library, each needed OpenCV library must be linked separately.

## Test {#test}

The project needs `libopencv_world.so`, `libopencv_world.so.405` and `libopencv_world.so.4.5.5` (as listed in the wiki). Copy them to `/lib` on the board.

## Wi-Fi on Buildroot {#wi-fi-on-buildroot}

Buildroot starts Wi-Fi with the script `wifi_start.sh`. The SSID and password can be set in `/buildroot/output/rockchip_rk3566/target/etc/wpa_supplicant.con` before building. `/usr/bin/wifi_start.sh` on the board:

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

The script copies `/etc/wpa_supplicant.conf`:

```
cp /etc/wpa_supplicant.conf /tmp/
```

so editing `/etc/wpa_supplicant.conf` on the board is enough to change the network.
