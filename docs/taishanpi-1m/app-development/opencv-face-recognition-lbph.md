---
title: OpenCV face recognition with Haar cascades
sidebar_label: Face recognition (Haar)
description: A Qt face recognition application for the TaishanPi 1M using OpenCV Haar cascades, with cross-compiled Qt and OpenCV.
---

# OpenCV face recognition with Haar cascades

**Applies to:** vendor Buildroot image, Ubuntu 22.04 build host; not tested on Armbian · **Source:** [LCKFB wiki: OpenCV face recognition with Haar cascades](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-opencv-face-recognition-haar-lpbh.html)

Contributed to the LCKFB wiki by 光阴似健.

The application detects faces with OpenCV's Haar cascade classifier and extracts face features with an algorithm from the OpenCV contrib modules. It stores data in an SQLite3 database and can export attendance records as CSV. It runs on the CPU only; there is no liveness detection.

The author published the application source and prebuilt files on Gitee; that repository is no longer available. This page keeps the environment steps:

1. Install Qt 5.12.12, OpenCV and the contrib modules on Ubuntu.
2. Build the Linux system with the MIPI screen configured and flash it to the JLCLab TaishanPi 1M.
3. Cross-compile Qt 5.12.12, OpenCV and the contrib modules for the RK3566.
4. Configure Qt Creator with the cross-compiled libraries and copy the libraries to the board (USB drive, NFS or similar).
5. Set up the environment on the board.

**Build environment:** Ubuntu 22.04, GCC 9, Qt 5.12.12, OpenCV 4.6, Linaro GCC 7.5 cross compiler.
**Hardware:** TaishanPi 1M 2 GB + 16 GB, UVC camera, 1280 x 800 screen, USB drive.

## Qt, OpenCV and contrib on Ubuntu {#qt-opencv-and-contrib-on-ubuntu}

To install Qt see [https://blog.csdn.net/dengjin20104042056/article/details/131705766](https://blog.csdn.net/dengjin20104042056/article/details/131705766).

For OpenCV and the contrib modules see [https://blog.csdn.net/qq_19449259/article/details/127701812](https://blog.csdn.net/qq_19449259/article/details/127701812) and [https://blog.csdn.net/qq_26943851/article/details/104434130](https://blog.csdn.net/qq_26943851/article/details/104434130) (both link the sources), or in short (install the other build dependencies as described in those guides):

- `sudo apt install cmake-qt-gui`
- `sudo apt install mingw-w64`
- `sudo apt install cmake`
- `sudo apt install git`

Then create a build directory, open a terminal in it and run **cmake-gui**. Keep the default Makefile generator. Set `opencv_extra_modules_path` (search for it) to the `modules` directory of contrib. The default install prefix is under `/usr`; change it (search `install`) if needed, but then change the OpenCV header and library paths in the Qt `.pro` file to match. Click Configure and Generate, then build and install with `sudo make -j12` and `sudo make install`. This build is for the PC.

## Build and flash the system {#build-and-flash-the-system}

Change the screen device tree as in the [Linux phone project](./projects/linux-phone/index.md), build and flash. The author used Buildroot.

## Cross-compile Qt, OpenCV and contrib {#cross-compile-qt-opencv-and-contrib}

For Qt, see [Qt5 on the TaishanPi 1M](./qt5.md).

For OpenCV, empty the OpenCV build directory and run cmake-gui again. This time choose to specify the cross compilers and select the installed cross compiler (see the Qt guide). Again set the contrib `modules` directory. Change the install prefix: otherwise the ARM build overwrites the x86 libraries installed before, and the code no longer runs on Ubuntu. Configure, Generate, then `make -j12` and `make install` (no `sudo` needed unless installing outside your home). Check with `file` that the libraries are ARM aarch64.

:::note
Cross-compiling OpenCV can fail with a **#define _FILE_OFFSET_BITS 64** error and with ``../../lib/libopencv_imgcodecs.so: undefined reference to `png_do_expand_palette_rgb8_neon'``. See [https://blog.csdn.net/amxld/article/details/111565705](https://blog.csdn.net/amxld/article/details/111565705) and [https://blog.csdn.net/u010571709/article/details/122103591](https://blog.csdn.net/u010571709/article/details/122103591).
:::

## Set up Qt Creator and copy the libraries {#build-the-application}

1. Unpack the cross-compiled OpenCV to `/opt/arm-opencv`.
2. Unpack the cross-compiled Qt to `/opt/arm-qt5.12.12`; create the directory if needed. The Qt build has its path compiled in and does not work from another path.
3. In Qt Creator, set up a cross-compile kit: add the qmake and the compilers, then the kit. It can be reused for other Qt programs.
4. Copy the Qt and OpenCV folders to `/opt` on the board.

## Set up the board {#start-the-application}

**Camera.** The application could not open the camera at first. Delete the board's own video nodes; the UVC camera then appears as `video9` and `video10`. Link them to `video0` and `video1`:

```
rm -rf /dev/video*

ln -s /dev/video9 /dev/video0

ln -s /dev/video10 /dev/video1
```

**Fonts and libraries.** Run `vi /etc/profile`, append the following, then `source` it or reboot:

```
export QT_DIR=/opt/arm-qt5.12.12
export PATH=$QT_DIR/bin:$PATH
export LD_LIBRARY_PATH=$QT_DIR/lib:$LD_LIBRARY_PATH
export QT_QPA_PLATFORM=linuxfb
export QT_PLUGIN_PATH=$QT_DIR/plugins
export QT_QPA_FONTDIR=/usr/share/fonts/truetype/arphic/
```
