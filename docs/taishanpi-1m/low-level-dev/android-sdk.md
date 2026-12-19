---
title: Build the Android 11 SDK
sidebar_label: Android SDK
description: Unpack and build the vendor Android 11 SDK for the TaishanPi 1M, and flash the result.
---

# Build the Android 11 SDK

**Applies to:** vendor Android 11 SDK on an Ubuntu 18.04 build host · **Source:** [LCKFB wiki: Android system SDK compilation](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/android-sdk-compilation.html)

This page builds the vendor Android SDK for the JLCLab TaishanPi 1M, so that you can customize your own image. Beginners may prefer the vendor's [training camp tutorial](https://lceda001.feishu.cn/wiki/CF38wAxs1irt0zkPxOXcWJuCnDd#JoOYdYMCeom4uLxpuD4caKWfnzb), which goes into more detail.

## Build host

Android needs a powerful host, above all memory: with too little memory the build fails outright, while a slower CPU only makes it take longer. The wiki builds on Ubuntu 18.04.6 LTS:

```
NAME="Ubuntu"
VERSION="18.04.6 LTS (Bionic Beaver)"
ID=ubuntu
ID_LIKE=debian
PRETTY_NAME="Ubuntu 18.04.6 LTS"
VERSION_ID="18.04"
HOME_URL="https://www.ubuntu.com/"
SUPPORT_URL="https://help.ubuntu.com/"
BUG_REPORT_URL="https://bugs.launchpad.net/ubuntu/"
PRIVACY_POLICY_URL="https://www.ubuntu.com/legal/terms-and-policies/privacy-policy"
VERSION_CODENAME=bionic
UBUNTU_CODENAME=bionic
```

For a host with 8 GB of memory, see [Android build with 8 GB of RAM](./android-build-8gb-ram.md).

## Download the SDK

The SDK is on the vendor cloud drive (see [Downloads](../downloads.md)): `百度网盘` -> `第05章.【立创·泰山派】系统SDK` -> `tspi_android_sdk_xxxxxxxx.tar.gz`. `xxxxxxxx` is the release date; the folder always holds the latest release.

Copy the archive to the build host. The path must not contain Chinese characters, and the disk needs at least 250 GB free: a fully built SDK is about 160 GB.

## Unpack the SDK

```
tar -zxvf tspi_android_sdk_20230909.tar.gz
```

`-z` is gzip, `-x` extract, `-v` list files, `-f` the archive name.

```
root@lckfb:/home/lckfb_tspi/android11/Release# ls
tspi_android_sdk_20230909  tspi_android_sdk_20230909.tar.gz
```

```
root@lckfb:/home/lckfb_tspi/android11/Release# cd tspi_android_sdk_20230909
```

## SDK layout

- `Android.bp`: Blueprint build file that defines modules.
- `art`: Android Runtime (ART).
- `bionic`: the C library.
- `bootable`: boot code such as the bootloader and boot images.
- `bootstrap.bash`: script that starts the build environment.
- `build`: build system code and scripts.
- `build.sh`: build script for the whole system.
- `compatibility`, `cts`: Compatibility Test Suite.
- `development`: development tools and libraries.
- `device`: device and platform specific code and configuration.
- `external`: third-party libraries and tools.
- `frameworks`: the Android framework.
- `hardware`: drivers and hardware abstraction layer (HAL).
- `javaenv.sh`: sets up the Java environment.
- `kernel`: the Linux kernel.
- `libcore`: Java core libraries.
- `libnativehelper`: helpers between native and Java code.
- `makefile`: top-level Makefile.
- `mkcombinedroot`: creates a combined root file system.
- `mkimage_ab.sh`: creates boot images for A/B systems.
- `mkimage.sh`: creates the RK3566 upgrade images.
- `out`: build output.
- `packages`: preinstalled apps and services.
- `pdk`: Platform Development Kit.
- `platform_testing`: tests that run on the device.
- `prebuilts`: prebuilt tools and libraries.
- `rkbin`: Rockchip binaries for the RK3566.
- `RKDocs`: Rockchip documentation.
- `rkst`: Rockchip toolchain files.
- `sdk`: Android SDK files.
- `system`: core system services.
- `test`: tests and test frameworks.
- `tools`: development utilities.
- `toolchain`: cross toolchain files.
- `u-boot`: U-Boot.
- `vendor`: vendor specific code and configuration.
- `rockdev`: firmware output.

The directories changed most often are `u-boot`, `kernel`, `vendor`, `system`, `device`, `frameworks` and `packages`.

## Install build dependencies

If your host fails to build the SDK, use the [Docker build host](./docker-build-host.md) and skip this step. On Ubuntu 18.04 install (one line; add `\` if you break it):

```
apt-get update && apt-get install -y git python make openjdk-8-jdk git-core gnupg flex bison gperf build-essential zip curl zlib1g-dev libgl1-mesa-dev gcc-multilib g++-multilib libc6-dev-i386 lib32ncurses5-dev x11proto-core-dev libx11-dev lib32z1-dev libxml2-utils xsltproc unzip python bc imagemagick ccache schedtool libssl-dev libncursesw5-dbg libncursesw5-dev libncurses5 libncursesw5 libncursesada5-dev libncurses5-dbg libncurses5-dev libncursesada-doc libncursesada5 libncurses-dev libncurses-gst libncurses5-dev clang
```

## Full build

In the SDK root:

```
root@lckfb:/home/lckfb_tspi/android11/Release/tspi_android_sdk_20230909# cd u-boot && ./make.sh rk3566 && cd ../kernel && make clean && make distclean && make ARCH=arm64 tspi_defconfig rk356x_evb.config android-11.config && make ARCH=arm64 tspi-rk3566-user-v10.img -j16 && cd .. && source build/envsetup.sh && lunch rk3566_tspi-userdebug && make installclean -j16 && make -j16 && ./mkimage.sh
```

What each part does:

- `cd u-boot` and `./make.sh rk3566`: build U-Boot for the RK3566.
- `cd ../kernel`, `make clean && make distclean`: clean earlier kernel builds and configuration.
- `make ARCH=arm64 tspi_defconfig rk356x_evb.config android-11.config`: configure the kernel from `tspi_defconfig` plus the two fragments.
- `make ARCH=arm64 tspi-rk3566-user-v10.img -j16`: build the kernel image for the board with 16 parallel jobs.
- `cd ..`, `source build/envsetup.sh`: return to the SDK root and set up the Android build environment.
- `lunch rk3566_tspi-userdebug`: select the TaishanPi target.
- `make installclean -j16` and `make -j16`: clean previous output and build Android.
- `./mkimage.sh`: create the upgrade images.

The first build takes long (the wiki reports a little over 4 hours); later builds are much faster. Most failures come from missing host dependencies; read the log. If the build runs out of memory, use fewer jobs, for example `-j8`.

The images are written to `rockdev/Image-rk3566_tspi`:

```
root@lckfb:/home/lckfb_tspi/android11/Release/tspi_android_sdk_20230909/rockdev/Image-rk3566_tspi# ls
baseparameter.img  boot.img    dtbo.img           misc.img       pcba_small_misc.img  recovery.img  super.img  vbmeta.img
boot-debug.img     config.cfg  MiniLoaderAll.bin  parameter.txt  pcba_whole_misc.img  resource.img  uboot.img
```

| Image | Contents | Partition |
|---|---|---|
| `baseparameter.img` | Display settings (resolution and picture adjustments), kept across reboots so the boot display stays the same | baseparameter |
| `boot-debug.img` | Like `boot.img`; gives root access on a user build | |
| `boot.img` | Android boot image: ramdisk, kernel `Image`, kernel DTB and `resource.img` | boot |
| `config.cfg` | Configuration file for RKDevTool | not flashed |
| `dtbo.img` | Device tree overlays (Android 10 and later) | dtbo |
| `MiniLoaderAll.bin` | Loader that runs before U-Boot: TPL initializes DDR and runs in SRAM; SPL runs in DDR and loads `uboot.img` | |
| `misc.img` | Bootloader control block (BCB) and A/B data; also carries a recovery-wipe flag, so the board enters recovery after flashing (used for PCBA tests) | misc |
| `pcba_small_misc.img` | Enters the simple PCBA test mode after flashing; rarely used | |
| `pcba_whole_misc.img` | Enters the full PCBA test mode after flashing; rarely used | |
| `parameter.txt` | Partition table (names, start and end addresses); read by the flashing tool, not written to flash | |
| `recovery.img` | Recovery ramdisk, kernel, DTB, DTBO and `resource.img`; used for repair and updates | recovery |
| `resource.img` | Rockchip resource image with logo and DTB; packed into `boot.img` and `recovery.img`, not flashed alone | |
| `super.img` | `odm.img`, `product.img`, `system.img`, `system_ext.img` and `vendor.img` | super |
| `uboot.img` | Trust image (ARM Trusted Firmware and OP-TEE OS), U-Boot and U-Boot DTB | uboot |
| `vbmeta.img` | Android Verified Boot (AVB) data | |

## Flash the separate images

`./mkimage.sh` (part of the full build) creates the separate images. If you rebuilt only the kernel, regenerate `boot.img` first, or the board may not boot:

```
 make ARCH=arm64 tspi_defconfig rk356x_evb.config android-11.config && make ARCH=arm64 tspi-rk3566-user-v10.img -j16
```

Then:

1. Download `Android_All_Config.cfg` from the vendor cloud drive (see [Downloads](../downloads.md)): `百度网盘` -> `第06章.【立创·泰山派】系统镜像` -> `【镜像】Android` -> `Android_All_Config.cfg`.
2. In RKDevTool, import the configuration. Addresses and names are correct; change each path to your `SDK/rockdev/Image-rk3566_tspi/` files.
3. Put the board into Loader mode and click Run (执行). Untick entries you do not want to update.

See [Install a system](../getting-started/install-system.md) for RKDevTool and Loader mode.

## Create update.img

This combines all images into one `update.img`, the format of the images LCKFB publishes in `第06章.【立创·泰山派】系统镜像`:

```
 ./build.sh -u
```

The output directory then also contains `update.img`:

```
SDK/rockdev/Image-rk3566_tspi# ls
baseparameter.img  boot.img    dtbo.img           misc.img       pcba_small_misc.img  recovery.img  super.img  update.img
boot-debug.img     config.cfg  MiniLoaderAll.bin  parameter.txt  pcba_whole_misc.img  resource.img  uboot.img  vbmeta.img
```

Flash `update.img` on the Upgrade Firmware (升级固件) tab of RKDevTool.

## Build U-Boot alone

```
cd u-boot && ./make.sh rk3566
```

## Build the kernel alone

```
make ARCH=arm64 BOOT_IMG=../rockdev/Image-rk3566_tspi/boot.img tspi-rk3566-user-v10.img -j32
```

This writes `boot.img` to the `kernel` directory. Flashing only `boot.img` applies kernel changes.

### Flash only boot.img

This needs a board that has been flashed normally before and can enter Loader mode (not MaskROM mode).

1. Import the boot-only configuration file linked from the wiki ([training camp page](https://lceda001.feishu.cn/wiki/CF38wAxs1irt0zkPxOXcWJuCnDd#DG41dAUL5o2fzVxtwi7cLdJTn9f)) in RKDevTool (right-click, import configuration). Only Boot is ticked.
2. Change the Boot path to `SDK/kernel/boot.img`, not the `boot.img` in `SDK/rockdev/Image-rk3566_tspi`.
3. Put the board into Loader mode and click Run. Flashing one image takes a few seconds. Other single images work the same way.

## Build Android alone

In a new terminal, set up the environment once:

```
 source build/envsetup.sh && lunch rk3566_tspi-userdebug
```

Avoid `make clean` unless needed: a clean rebuild takes very long. If a change does not show up, `installclean` and build again:

```
 make installclean -j16 && make -j16
```

Single modules can be built and pushed to the device with adb for debugging:

```
mm    # build the module in the current directory (needs an Android.mk there)
mmm   # build the module in a given path (needs an Android.mk there)
```
