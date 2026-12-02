---
title: "OpenCV face recognition: Haar cascade and LBPH"
sidebar_label: Face recognition (Haar + LBPH)
description: A Qt face recognition application for the TaishanPi 1M using OpenCV Haar cascades and LBPH, with cross-compiled Qt and OpenCV.
---

# OpenCV face recognition: Haar cascade and LBPH {#opencv-face-recognition-haar-cascade-and-lbph}

Applies to: the LCKFB vendor Buildroot image (Ubuntu also works for the quick start; Debian did not work for the author), with an Ubuntu 22.04 build host. Not tested on Armbian. From the LCKFB wiki: [OpenCV face recognition: Haar cascade + LPBH](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-opencv-face-recognition-haar-lpbh.html).

Contributed to the LCKFB wiki by 光阴似健.

The application detects faces with OpenCV's Haar cascade classifier and extracts face features with the LBPH algorithm (from the contrib modules; the wiki writes "LPBH"). It stores data in an SQLite3 database and can export attendance records as CSV. It runs on the CPU only; there is no liveness detection.

Steps:

1. Install Qt 5.12.12, OpenCV and the contrib modules on Ubuntu, so the code also builds there.
2. Build the Linux system with the MIPI screen configured and flash it to the JLCLab TaishanPi 1M.
3. Cross-compile Qt 5.12.12, OpenCV and the contrib modules for the RK3566.
4. Configure Qt Creator with the cross-compiled libraries, build the application for ARM, and copy libraries and application to the board (USB drive, NFS or similar).
5. Start the application and set up the environment.

**Build environment:** Ubuntu 22.04, GCC 9, Qt 5.12.12, OpenCV 4.6, Linaro GCC 7.5 cross compiler.
**Hardware:** TaishanPi 1M 2 GB + 16 GB, UVC camera, 1280 x 800 screen, USB drive.

Files: [https://gitee.com/LJ96324/rk3566.git](https://gitee.com/LJ96324/rk3566.git). The `face-test` binary there is an optimized build; the published source is the unoptimized version.

## Qt, OpenCV and contrib on Ubuntu {#qt-opencv-and-contrib-on-ubuntu}

Only needed to change the code; otherwise use the prebuilt `face-test` binary. To install Qt see [https://blog.csdn.net/dengjin20104042056/article/details/131705766](https://blog.csdn.net/dengjin20104042056/article/details/131705766).

For OpenCV and the contrib modules see [https://blog.csdn.net/qq_19449259/article/details/127701812](https://blog.csdn.net/qq_19449259/article/details/127701812) and [https://blog.csdn.net/qq_26943851/article/details/104434130](https://blog.csdn.net/qq_26943851/article/details/104434130) (both link the sources), or in short:

- `sudo apt install cmake-qt-gui`
- `sudo apt install mingw-w64`
- `sudo apt install cmake`
- `sudo apt install build-essential libgtk2.0-dev libavcodec-dev libavformat-dev libjpeg.dev libtiff4.dev libswscale-dev libjasper-dev`
- `sudo apt install git`

Then create a build directory (**mkdir bulid** in the wiki), open a terminal in it and run **cmake-gui**. Keep the default Makefile generator. Set `opencv_extra_modules_path` (search for it) to the `modules` directory of contrib. The default install prefix is under `/usr`; change it (search `install`) if needed, but then change the OpenCV header and library paths in the Qt `.pro` file to match. Click Configure and Generate, then build and install with `sudo make -j12` and `sudo make install`. This build is for the PC.

## Build and flash the system {#build-and-flash-the-system}

Change the screen device tree as in the [Linux phone project](./projects/linux-phone/index.md), build and flash. The author used Buildroot.

## Cross-compile Qt, OpenCV and contrib {#cross-compile-qt-opencv-and-contrib}

The prebuilt files can be downloaded instead (see [Quick start](#quick-start)).

For Qt, see [Qt5 on the TaishanPi 1M](./qt5.md).

For OpenCV, empty the OpenCV build directory and run cmake-gui again. This time choose to specify the cross compilers and select the installed cross compiler (see the Qt guide). Again set the contrib `modules` directory. Change the install prefix: otherwise the ARM build overwrites the x86 libraries installed before, and the code no longer runs on Ubuntu. Configure, Generate, then `make -j12` and `make install` (no `sudo` needed unless installing outside your home). Check with `file` that the libraries are ARM aarch64.

:::note
Cross-compiling OpenCV can fail with a **#define _FILE_OFFSET_BITS 64** error and with ``../../lib/libopencv_imgcodecs.so: undefined reference to `png_do_expand_palette_rgb8_neon'``. See [https://blog.csdn.net/amxld/article/details/111565705](https://blog.csdn.net/amxld/article/details/111565705) and [https://blog.csdn.net/u010571709/article/details/122103591](https://blog.csdn.net/u010571709/article/details/122103591).
:::

## Build the application and copy it to the board {#build-the-application}

1. Unpack the cross-compiled OpenCV to `/opt/arm-opencv`.
2. Unpack the cross-compiled Qt (the author's archive, or your own build) to `/opt/arm-qt5.12.12`; create the directory if needed. The Qt build has its path compiled in and does not work from another path.
3. In Qt Creator, set up a cross-compile kit: add the qmake and the compilers, then the kit. It can be reused for other Qt programs.
4. Open the project and build it.
5. Copy the Qt and OpenCV folders to `/opt` on the board, and unpack the font archive in `/usr/share`.

## Start the application {#start-the-application}

**Camera.** The application cannot open the camera at first. Delete the board's own video nodes; the UVC camera then appears as `video9` and `video10`. Link them to `video0` and `video1`:

```
rm -rf /dev/video\*

ln -s /dev/video9 /dev/video0

ln -s /dev/video10 /dev/video1
```

As written in the wiki, `\*` is escaped, so the shell matches only a file literally named `video*`; to delete all video nodes the `*` must be unescaped.

**Fonts and libraries.** Run `vi /etc/profile`, append the following, then `source` it or reboot:

```
export QT_DIR=/opt/arm-qt5.12.12
export PATH=$QT_DIR/bin:$PATH
export LD_LIBRARY_PATH=$QT_DIR/lib:$LD_LIBRARY_PATH
export QT_QPA_PLATFORM=linuxfb
export QT_PLUGIN_PATH=$QT_DIR/plugins
export QT_QPA_FONTDIR=/usr/share/fonts/truetype/arphic/
```

Run the application with `./face-test`.

## Quick start {#quick-start}

1. Flash Buildroot or Ubuntu. On Ubuntu, kill the desktop program, otherwise the screen flickers. Debian did not work for the author.
2. From [https://gitee.com/LJ96324/rk3566](https://gitee.com/LJ96324/rk3566), download the four files. Unpack **arm-qt5.tar.gz** and **arm-opencv.tar.gz** in `/opt/`, and **fonts.tar.gz** in **usr/share/**. To unpack: `gzip -d xxx.tar.gz tar -xavf xxx.tar`.
3. Set up the environment as in [Start the application](#start-the-application) and run it.
