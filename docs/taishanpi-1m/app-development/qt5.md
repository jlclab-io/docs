---
title: Qt5 on the TaishanPi 1M
sidebar_label: Qt5
description: Cross-compile Qt 5.12.10 for the vendor Ubuntu image, or add Qt5 to the vendor Buildroot image, and run a Qt program.
---

# Qt5 on the TaishanPi 1M

Applies to: the LCKFB vendor Ubuntu image and the LCKFB Linux SDK with Buildroot, with an Ubuntu 18.04.6 PC or virtual machine as the build host. Not tested on Armbian. From the LCKFB wiki: [Qt5 porting](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/transplant-qt5.html).

The demo project was written with Qt 5.12.10 on Windows. The example program is called `ClockTop`.

## Ubuntu {#ubuntu}

Qt and the project are cross-compiled on the PC; the result runs on the JLCLab TaishanPi 1M.

### 1. Install the cross compiler {#install-the-cross-compiler}

Download the Linaro toolchain from [https://releases.linaro.org/components/toolchain/binaries/latest-7/aarch64-linux-gnu/](https://releases.linaro.org/components/toolchain/binaries/latest-7/aarch64-linux-gnu/). Copy **gcc-linaro-7.5.0-2019.12-x86_64_aarch64-linux-gnu.tar.xz** to `/opt` and unpack it there:

```
sudo tar -xvf gcc-linaro-7.5.0-2019.12-x86_64_aarch64-linux-gnu.tar -C /opt/
```

Rename the folder to **gcc-aarch64-linux-gnu**:

```
sudo mv gcc-linaro-7.5.0-2019.12-x86_64_aarch64-linux-gnu gcc-aarch64-linux-gnu
```

Add **/opt/gcc-aarch64-linux-gnu/bin** to `PATH`:

```
sudo gedit /etc/profile
```

Append:

```
export PATH="/opt/gcc-aarch64-linux-gnu/bin:$PATH"
```

Apply it and reboot:

```
source  /etc/profile
```

```
reboot
```

Check:

```
aarch64-linux-gnu-gcc -v
```

It prints the compiler version if the installation worked.

### 2. Cross-compile the Qt libraries {#cross-compile-the-qt-libraries}

:::note
If cross-compiling Qt keeps failing, LCKFB provides a prebuilt Qt 5.12.10: from the [download center](../downloads.md), Baidu cloud drive -> `第11章.【立创·泰山派】常见问题` -> `Qt5.12.10-arm(已经交叉编译)【RK3566】` -> `qt5.12.10.tar.gz`.
:::

Download the Qt 5.12.10 source from [https://download.qt.io/archive/qt/5.12/5.12.10/single/](https://download.qt.io/archive/qt/5.12/5.12.10/single/). The `md5sums.txt` there holds the checksums; check the download after copying it to the build host.

Copy the archive to `/opt` and unpack it:

```
tar -xvf qt-everywhere-src-5.12.10.tar.xz
```

Edit the qmake configuration:

```
sudo gedit /opt/qt-everywhere-src-5.12.10/qtbase/mkspecs/linux-aarch64-gnu-g++/qmake.conf
```

Change it to:

```
#
# qmake configuration for building with aarch64-linux-gnu-g++
#

MAKEFILE_GENERATOR      = UNIX
CONFIG                 += incremental
QMAKE_INCREMENTAL_STYLE = sublib

QT_QPA_DEFAULT_PLATFORM = linuxfb
QMAKE_CFLAGS_RELEASE += -O2 -march=armv8-a -lts
QMAKE_CXXFLAGS_RELEASE += -O2 -march=armv8-a -lts

include(../common/linux.conf)
include(../common/gcc-base-unix.conf)
include(../common/g++-unix.conf)

# modifications to g++.conf
QMAKE_CC                = aarch64-linux-gnu-gcc
QMAKE_CXX               = aarch64-linux-gnu-g++
QMAKE_LINK              = aarch64-linux-gnu-g++
QMAKE_LINK_SHLIB        = aarch64-linux-gnu-g++

# modifications to linux.conf
QMAKE_AR                = aarch64-linux-gnu-ar cqs
QMAKE_OBJCOPY           = aarch64-linux-gnu-objcopy
QMAKE_NM                = aarch64-linux-gnu-nm -P
QMAKE_STRIP             = aarch64-linux-gnu-strip
load(qt_config)
```

The three added lines:

- `QT_QPA_DEFAULT_PLATFORM = linuxfb`: Qt applications use the Linux framebuffer as the default platform plugin.
- `QMAKE_CFLAGS_RELEASE += -O2 -march=armv8-a -lts`: C release flags; optimization level 2, code for ARMv8-A.
- `QMAKE_CXXFLAGS_RELEASE += -O2 -march=armv8-a -lts`: the same for C++.

Enter the source folder:

```
cd /opt/qt-everywhere-src-5.12.10/
```

Create a configure script:

```
sudo gedit autoConfig.sh
```

with this content:

```
#!/bin/sh
./configure \
-prefix /opt/qt5.12.10-arm \
-confirm-license \
-opensource \
-release \
-make libs \
-xplatform linux-aarch64-gnu-g++ \
-pch \
-qt-libjpeg \
-qt-libpng \
-qt-zlib \
-no-opengl \
-no-sse2 \
-no-openssl \
-no-cups \
-no-glib \
-no-dbus \
-no-separate-debug-info \
```

- `-prefix /opt/qt5.12.10-arm`: install location.
- `-confirm-license`, `-opensource`: accept the license, open source edition.
- `-release`: release build, not debug.
- `-make libs`: build only the libraries, no examples.
- `-xplatform linux-aarch64-gnu-g++`: target Linux on aarch64 with the GNU toolchain.
- `-pch`: precompiled headers, for a faster build.
- `-qt-libjpeg`, `-qt-libpng`, `-qt-zlib`: the libjpeg, libpng and zlib used by Qt.
- `-no-opengl`, `-no-sse2`, `-no-openssl`, `-no-cups`, `-no-glib`, `-no-dbus`: leave out OpenGL, SSE2 optimization, OpenSSL, CUPS printing, GLib and D-Bus.
- `-no-separate-debug-info`: no separate debug information files.

Make it executable and run it; it generates the `Makefile`:

```
sudo chmod 777 autoConfig.sh
```

```
./autoConfig.sh
```

Build (this takes a while) and install:

```
sudo make -j12
```

```
sudo make install
```

`/opt/qt5.12.10-arm` now exists.

### 3. Compile the Qt project {#compile-the-qt-project}

Copy the project to any folder on the build host. Delete its **.user** file; it holds the Windows user settings. In the project folder, generate the `Makefile` with the cross-built qmake (adjust the absolute path if qmake is elsewhere):

```
/opt/qt5.12.10-arm/bin/qmake
```

Then build:

```
sudo make -j12
```

The executable has the name of the `.pro` file; in the wiki's example this is `ClockTop`, the file to copy to the board.

### 4. Install the Qt libraries on the board {#install-the-qt-libraries-on-the-board}

Qt programs need the `qt5.12.10-arm` folder on the board. (The prebuilt archive from the note above can be used instead.) In `/opt` on the build host, pack it:

```
tar -zcvf qt5.12.10.tar.gz qt5.12.10-arm
```

Copy `qt5.12.10.tar.gz` to `/opt` on the board (USB drive or any other transfer tool) and unpack it there:

```
sudo tar -xvzf qt5.12.10.tar.gz
```

Add the Qt runtime settings to the environment:

```
sudo vi /etc/profile
```

Append:

```
export QTEDIR=/opt/qt5.12.10-arm/
export LD_LIBRARY_PATH=/opt/qt5.12.10-arm/lib:$LD_LIBRARY_PATH
export QT_QPA_PLATFORM_PLUGIN_PATH=$QTEDIR/plugins
export QT_QPA_PLATFORM=linuxfb
export QT_QPA_FONTDIR=/usr/share/fonts/truetype/ubuntu
```

- `QTEDIR`: the Qt installation directory.
- `LD_LIBRARY_PATH`: adds the Qt libraries to the runtime library search path.
- `QT_QPA_PLATFORM_PLUGIN_PATH`: the Qt platform plugin directory.
- `QT_QPA_PLATFORM`: the platform plugin; `linuxfb` draws to the Linux framebuffer.
- `QT_QPA_FONTDIR`: the font directory. It can point elsewhere; if the project uses a specific font, copy its `.ttf` file to the board and point here.

Reboot the board:

```
reboot
```

### 5. Run the Qt program {#run-the-qt-program}

Copy `ClockTop` to the board (USB drive or other tool) and run it:

```
sudo ./ClockTop
```

## Buildroot {#buildroot}

Buildroot can build Qt5 into the root file system of the image.

### 1. Build the SDK {#build-the-sdk}

:::warning
Build the whole SDK first, then change Buildroot. See [Linux SDK](../low-level-dev/linux-sdk.md).
:::

In the SDK directory, select the TaishanPi board configuration and the Buildroot root file system:

```
./build.sh lunch && export RK_ROOTFS_SYSTEM=buildroot
```

Then build (this takes a while; make sure the required packages are installed, see the SDK build page): `./build.sh all`.

### 2. Load the environment {#load-the-environment}

Still in the SDK root (not in `buildroot`), load the variables and functions of **buildroot/build/envsetup.sh** into the shell:

```
source buildroot/build/envsetup.sh
```

Select `65`.

### 3. Add Qt in menuconfig {#add-qt-in-menuconfig}

In the SDK root:

```
make menuconfig
```

Go to **Target packages** -> **Graphic libraries and applications (graphic/text)**, select **Qt5** with `y`, press Enter and set:

```
[*] Qt5  --->
        [*] gui module
            [*] widgets module
        [*] fontconfig support
        [*] GIF support
        [*] JPEG support
        [*] PNG support
        [*] syslog support
        [*] Enable Tslib support
        [*] qt5serialport
        [*] qt5virtualkeyboard
            (en_GB) language layouts
```

- gui module, widgets module: the Qt5 GUI and Widgets modules.
- fontconfig support: Qt uses Fontconfig to manage fonts at run time.
- GIF, JPEG, PNG support: image formats.
- syslog support: system log support.
- Enable Tslib support: Tslib, a touch screen abstraction library.
- qt5serialport: the serial port module.
- qt5virtualkeyboard, (en_GB) language layouts: the virtual keyboard with British English as the default layout.

Choose Save, then Exit until menuconfig closes.

### 4. Save the configuration {#save-the-configuration}

In the SDK root, make the saved configuration the default:

```
make savedefconfig
```

### 5. Build {#build}

```
./build.sh all
```

The build downloads the added packages, Qt5 among them. If a download fails or is too slow (often because the virtual machine cannot reach the site), download the file on another computer from the URL in the error, put it in the `dl` folder in `buildroot` and run `./build.sh all` again.

### 6. Check the result {#check-the-result}

The folder **qt5base-5.15.2** appears under **/buildroot/output/build**. Qt files must also be present under **/buildroot/output/rockchip_rk3566/target**; check with:

```
sudo find * -name "*qt*"
```

### 7. Make the image {#make-the-image}

In the SDK root:

```
./mkfirmware.sh
```

To flash only the root file system, use `rootfs.img` in the `rockdev` folder of the SDK. For the full image (`update.img`), also run:

```
./build.sh updateimg
```

### 8. Flash the image {#flash-the-image}

The images are in the `rockdev` folder of the SDK. See [Install a system](../getting-started/install-system.md) for flashing.

### 9. Compile the Qt project {#compile-the-qt-project-buildroot}

Use the qmake built by Buildroot, in the Linux SDK at `/buildroot/output/rockchip_rk3566/build/qt5base-5.15.2/bin/qmake`.

Copy the project to any folder on the build host and delete its **.user** file. In the project folder (the path below is the wiki author's; use your own):

```
sudo /home/lipeng/share/TaiShanPai/linuxSDK/buildroot/output/rockchip_rk3566/build/qt5base-5.15.2/bin/qmake ClockTop.pro
```

This creates a `Makefile`. Build and make the result executable:

```
sudo make
```

```
sudo chmod 777 ClockTop
```

### 10. Run the Qt program {#run-the-qt-program-buildroot}

Copy `ClockTop` to the board and run it:

```
./ClockTop
```

or, to select the Linux framebuffer as display platform explicitly:

```
./ClockTop --platform linuxfb
```
