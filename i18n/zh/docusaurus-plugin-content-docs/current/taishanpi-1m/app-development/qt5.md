---
title: TaishanPi 1M 上的 Qt5
sidebar_label: Qt5
description: 为官方 Ubuntu 镜像交叉编译 Qt 5.12.10，或在官方 Buildroot 镜像中加入 Qt5，并运行 Qt 程序。
---

# TaishanPi 1M 上的 Qt5 {#qt5-on-the-taishanpi-1m}

适用于：LCKFB 官方 Ubuntu 镜像，以及使用 Buildroot 的 LCKFB Linux SDK，编译主机为 Ubuntu 18.04.6 PC 或虚拟机。未在 Armbian 上公开测试。来源：LCKFB wiki [Qt5移植](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/transplant-qt5.html)。

演示项目是在 Windows 上用 Qt 5.12.10 编写的，示例程序名为 `ClockTop`。

## Ubuntu {#ubuntu}

在 PC 上交叉编译 Qt 源码和项目，得到能在 JLCLab TaishanPi 1M 上运行的程序。

### 1. 安装交叉编译器 {#install-the-cross-compiler}

从 [https://releases.linaro.org/components/toolchain/binaries/latest-7/aarch64-linux-gnu/](https://releases.linaro.org/components/toolchain/binaries/latest-7/aarch64-linux-gnu/) 下载 Linaro 工具链。把 **gcc-linaro-7.5.0-2019.12-x86_64_aarch64-linux-gnu.tar.xz** 复制到 `/opt`，在 `/opt` 下解压：

```
sudo tar -xvf gcc-linaro-7.5.0-2019.12-x86_64_aarch64-linux-gnu.tar -C /opt/
```

把文件夹重命名为 **gcc-aarch64-linux-gnu**：

```
sudo mv gcc-linaro-7.5.0-2019.12-x86_64_aarch64-linux-gnu gcc-aarch64-linux-gnu
```

把 **/opt/gcc-aarch64-linux-gnu/bin** 加入 `PATH`：

```
sudo gedit /etc/profile
```

在文件末尾添加：

```
export PATH="/opt/gcc-aarch64-linux-gnu/bin:$PATH"
```

使环境变量生效并重启：

```
source  /etc/profile
```

```
reboot
```

检查：

```
aarch64-linux-gnu-gcc -v
```

安装成功时会输出编译器版本。

### 2. 交叉编译 Qt 库 {#cross-compile-the-qt-libraries}

:::note
如果交叉编译 Qt 一直失败，可以直接用 LCKFB 提供的已编译好的 Qt 5.12.10：[下载中心](../downloads.md) -> 百度网盘 -> `第11章.【立创·泰山派】常见问题` -> `Qt5.12.10-arm(已经交叉编译)【RK3566】` -> `qt5.12.10.tar.gz`。
:::

从 [https://download.qt.io/archive/qt/5.12/5.12.10/single/](https://download.qt.io/archive/qt/5.12/5.12.10/single/) 下载 Qt 5.12.10 源码。该目录下的 `md5sums.txt` 是校验码，传到编译主机后建议校验一下。

把压缩包复制到 `/opt` 并解压：

```
tar -xvf qt-everywhere-src-5.12.10.tar.xz
```

编辑 qmake 配置文件：

```
sudo gedit /opt/qt-everywhere-src-5.12.10/qtbase/mkspecs/linux-aarch64-gnu-g++/qmake.conf
```

改为：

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

新增的三行：

- `QT_QPA_DEFAULT_PLATFORM = linuxfb`：Qt 应用默认使用 Linux Framebuffer 平台插件。
- `QMAKE_CFLAGS_RELEASE += -O2 -march=armv8-a -lts`：Release 模式下的 C 编译选项，优化级别 2，生成 ARMv8-A 代码。
- `QMAKE_CXXFLAGS_RELEASE += -O2 -march=armv8-a -lts`：C++ 的同样设置。

进入源码目录：

```
cd /opt/qt-everywhere-src-5.12.10/
```

创建配置脚本：

```
sudo gedit autoConfig.sh
```

内容如下：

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

- `-prefix /opt/qt5.12.10-arm`：安装路径。
- `-confirm-license`、`-opensource`：接受许可协议，使用开源版本。
- `-release`：编译发布版本，不是调试版本。
- `-make libs`：只编译库，不编译示例程序。
- `-xplatform linux-aarch64-gnu-g++`：目标平台为 aarch64 Linux，使用 GNU 工具链。
- `-pch`：启用预编译头文件，加快编译。
- `-qt-libjpeg`、`-qt-libpng`、`-qt-zlib`：Qt 使用的 libjpeg、libpng 和 zlib。
- `-no-opengl`、`-no-sse2`、`-no-openssl`、`-no-cups`、`-no-glib`、`-no-dbus`：不编译 OpenGL、SSE2 优化、OpenSSL、CUPS 打印、GLib 和 D-Bus。
- `-no-separate-debug-info`：不生成单独的调试信息文件。

加执行权限并运行，生成 `Makefile`：

```
sudo chmod 777 autoConfig.sh
```

```
./autoConfig.sh
```

编译（时间较长）并安装：

```
sudo make -j12
```

```
sudo make install
```

完成后 `/opt` 下出现 `/opt/qt5.12.10-arm`。

### 3. 编译 Qt 项目 {#compile-the-qt-project}

把项目复制到编译主机任意目录，删除其中的 **.user** 文件（Windows 下的用户配置）。在项目目录下用交叉编译的 qmake 生成 `Makefile`（qmake 位置不同时改成实际的绝对路径）：

```
/opt/qt5.12.10-arm/bin/qmake
```

然后编译：

```
sudo make -j12
```

生成的可执行文件与 `.pro` 文件同名；wiki 的例子中是 `ClockTop`，就是要拷到板子上的文件。

### 4. 在板上安装 Qt 库 {#install-the-qt-libraries-on-the-board}

Qt 程序运行需要板上有 `qt5.12.10-arm` 文件夹（也可以用上面提示里的预编译压缩包）。在编译主机的 `/opt` 下打包：

```
tar -zcvf qt5.12.10.tar.gz qt5.12.10-arm
```

把 `qt5.12.10.tar.gz` 拷到板子的 `/opt` 下（U 盘或其他传输工具），解压：

```
sudo tar -xvzf qt5.12.10.tar.gz
```

把 Qt 运行环境加入环境变量：

```
sudo vi /etc/profile
```

在文件末尾添加：

```
export QTEDIR=/opt/qt5.12.10-arm/
export LD_LIBRARY_PATH=/opt/qt5.12.10-arm/lib:$LD_LIBRARY_PATH
export QT_QPA_PLATFORM_PLUGIN_PATH=$QTEDIR/plugins
export QT_QPA_PLATFORM=linuxfb
export QT_QPA_FONTDIR=/usr/share/fonts/truetype/ubuntu
```

- `QTEDIR`：Qt 安装目录。
- `LD_LIBRARY_PATH`：把 Qt 库目录加入运行时库搜索路径。
- `QT_QPA_PLATFORM_PLUGIN_PATH`：Qt 平台插件目录。
- `QT_QPA_PLATFORM`：平台插件；`linuxfb` 表示输出到 Linux Framebuffer。
- `QT_QPA_FONTDIR`：字体目录。可以改为其他路径；项目指定了某种字体时，把对应的 `.ttf` 文件拷到板上并指向它。

重启开发板：

```
reboot
```

### 5. 运行 Qt 程序 {#run-the-qt-program}

把 `ClockTop` 拷到板上（U 盘或其他工具），运行：

```
sudo ./ClockTop
```

## Buildroot {#buildroot}

Buildroot 可以把 Qt5 编进镜像的根文件系统。

### 1. 编译 SDK {#build-the-sdk}

:::warning
先完整编译一次 SDK，再修改 Buildroot。参考 [Linux SDK](../low-level-dev/linux-sdk.md)。
:::

在 SDK 目录下选择 TaishanPi 板级配置和 Buildroot 根文件系统：

```
./build.sh lunch && export RK_ROOTFS_SYSTEM=buildroot
```

然后编译（时间较长；确保必要的软件都已安装，见 SDK 编译页面）：`./build.sh all`。

### 2. 加载环境变量 {#load-the-environment}

仍在 SDK 根目录下（不用进入 `buildroot`），把 **buildroot/build/envsetup.sh** 中的变量和函数加载到当前 shell：

```
source buildroot/build/envsetup.sh
```

选择 `65`。

### 3. 在 menuconfig 中添加 Qt {#add-qt-in-menuconfig}

在 SDK 根目录下：

```
make menuconfig
```

进入 **Target packages** -> **Graphic libraries and applications (graphic/text)**，用 `y` 选中 **Qt5**，回车进入，设置为：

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

- gui module、widgets module：Qt5 的 GUI 和 Widgets 模块。
- fontconfig support：Qt 运行时用 Fontconfig 管理字体。
- GIF、JPEG、PNG support：图片格式支持。
- syslog support：系统日志支持。
- Enable Tslib support：Tslib，触摸屏抽象库。
- qt5serialport：串口通信模块。
- qt5virtualkeyboard、(en_GB) language layouts：虚拟键盘，默认布局为英国英语。

选择 Save 保存，再一路 Exit 退出 menuconfig。

### 4. 保存配置 {#save-the-configuration}

在 SDK 根目录下把刚保存的配置设为默认配置：

```
make savedefconfig
```

### 5. 编译 {#build}

```
./build.sh all
```

编译时会自动下载新添加的软件包，包括 Qt5。如果下载报错或太慢（通常是虚拟机打不开网站），在另一台电脑上按报错里的地址下载文件，放到 `buildroot` 下的 `dl` 文件夹，再执行 `./build.sh all` 继续。

### 6. 检查结果 {#check-the-result}

**/buildroot/output/build** 下会出现 **qt5base-5.15.2** 文件夹。**/buildroot/output/rockchip_rk3566/target** 下也必须能找到 Qt 相关文件，用下面的命令检查：

```
sudo find * -name "*qt*"
```

### 7. 生成镜像 {#make-the-image}

在 SDK 根目录下：

```
./mkfirmware.sh
```

只烧录根文件系统时，用 SDK 根目录 `rockdev` 文件夹里的 `rootfs.img`。需要完整镜像（`update.img`）时再执行：

```
./build.sh updateimg
```

### 8. 烧录镜像 {#flash-the-image}

镜像都在 SDK 的 `rockdev` 文件夹中。烧录方法见[安装系统](../getting-started/install-system.md)。

### 9. 编译 Qt 项目 {#compile-the-qt-project-buildroot}

使用 Buildroot 编译出的 qmake，位于 Linux SDK 下的 `/buildroot/output/rockchip_rk3566/build/qt5base-5.15.2/bin/qmake`。

把项目复制到编译主机任意目录，删除 **.user** 文件。在项目目录下执行（下面是 wiki 作者的路径，换成自己的）：

```
sudo /home/lipeng/share/TaiShanPai/linuxSDK/buildroot/output/rockchip_rk3566/build/qt5base-5.15.2/bin/qmake ClockTop.pro
```

生成 `Makefile`。编译并给生成的程序加权限：

```
sudo make
```

```
sudo chmod 777 ClockTop
```

### 10. 运行 Qt 程序 {#run-the-qt-program-buildroot}

把 `ClockTop` 拷到板上运行：

```
./ClockTop
```

或者显式指定 Linux Framebuffer 作为显示平台：

```
./ClockTop --platform linuxfb
```
