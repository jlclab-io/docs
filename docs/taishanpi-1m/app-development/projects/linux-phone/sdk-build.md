---
title: SDK build
sidebar_label: SDK build
description: Download, sync and build the repo versions of the vendor Linux and Android 11 SDKs for the TaishanPi 1M, flash the result and build a single kernel module.
---

# SDK build

**Applies to:** vendor Linux SDK and Android 11 SDK on an Ubuntu 18.04 build host · **Source:** [LCKFB wiki: Part 2, SDK build](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/sdk-compile.html)

Part 2 of the [Linux phone project](./index.md) for the JLCLab TaishanPi 1M. Building the SDK is not needed for application work on a prebuilt image. It is needed to add drivers (for example CH340 in the kernel), bring up a new screen, customise the system or support your own board. Most build failures are environment problems.

Video lesson (Bilibili, Chinese): [TaishanPi RK3566 Linux board training camp, lesson 1](https://www.bilibili.com/video/BV1QT4m1S7Ae/).

## Environment

The wiki author builds on a Windows 10 PC running a VM set up as in [VirtualBox build host](../../../low-level-dev/virtualbox-build-host.md). A different environment may give other errors; beginners should use the same one.

```
$ lsb_release -a
No LSB modules are available.
Distributor ID: Ubuntu
Description:    Ubuntu 18.04.6 LTS
Release:        18.04
Codename:       bionic
```

Schematic walkthrough (JLCEDA Pro project): [https://pro.lceda.cn/editor#id=7360e73de5dd428e9f29e10573f2d8ac,tab=*560bd0a5ad4247b99a5038770b717786](https://pro.lceda.cn/editor#id=7360e73de5dd428e9f29e10573f2d8ac,tab=*560bd0a5ad4247b99a5038770b717786)

## Linux SDK

General reference: [Linux SDK](../../../low-level-dev/linux-sdk.md). The SDK is a repo package: repo manages the git repositories, so your changes are tracked.

### Get the SDK

Download, unpack and sync the SDK, and install its build dependencies, as described in [Linux SDK](../../../low-level-dev/linux-sdk.md): [Download the SDK](../../../low-level-dev/linux-sdk.md#download-the-sdk), [Unpack the SDK](../../../low-level-dev/linux-sdk.md#unpack-the-sdk), [Sync the sources](../../../low-level-dev/linux-sdk.md#sync-the-sources) and [Install build dependencies](../../../low-level-dev/linux-sdk.md#install-build-dependencies). The wiki author keeps the SDK on the Samba share set up in [Environment setup](./environment-setup.md#samba).

### Select the board configuration

Choose `3. BoardConfig-rk3566-tspi-v10.mk`:

```
./build.sh lunch
```

### Build Buildroot

Select Buildroot. Run this again in every new terminal:

```
export RK_ROOTFS_SYSTEM=buildroot
```

Full build:

```
./build.sh all
```

:::note
`./build.sh all` builds only U-Boot, kernel, rootfs and recovery. Afterwards run `./mkfirmware.sh` to package the firmware and `./build.sh updateimg` to make the image. Skipping these two is the usual reason a flashed image is not your own build.
:::

During the build a power-domain selection dialog appears. A wrong choice makes the build fail: set VCCIO4 and VCCIO6 to 1.8 V and all others to 3.3 V. If no dialog appears, install `sudo apt install whiptail` and build again.

If the build fails, check the VM and the installed packages against this guide.

Package the firmware:

```
./mkfirmware.sh
```

Check that the packaged files carry the current time.

#### Flash the separate partition images

1. Get the Linux config file (`.cfg`) from the [Downloads](../../../downloads.md) page: Baidu cloud drive, `第06章.【立创·泰山派】系统镜像` -> `【镜像】Ubuntu`.
2. Open `RKDevTool.exe` on Windows and import the config file. Change the file paths to the packaged files on the Samba drive.
3. Hold the REC button on the TaishanPi 1M, tap RST, release REC when the board is in Loader mode.
4. When the tool shows a LOADER device, click "执行" (Run).

#### Make and flash update.img

Separate partition files need the config file to flash and are awkward to share. Pack them into one image. Run `./mkfirmware.sh` first so the packaged firmware is current:

```
./build.sh updateimg
```

A new `update.img` with the current time appears in the SDK. In `RKDevTool.exe`, open the "升级固件" (Upgrade Firmware) tab, select this `update.img` on the Samba drive, put the board in Loader mode as above and start the upgrade.

After flashing, HDMI shows the Buildroot system after a short wait.

### Build Debian

Select Debian. Run this again in every new terminal:

```
export RK_ROOTFS_SYSTEM=debian
```

Install the Debian build dependencies:

```
cd debian
```

```
sudo apt-get install binfmt-support qemu-user-static live-build
```

```
sudo dpkg -i ubuntu-build-service/packages/*
```

Ignore errors from this command and repair afterwards:

```
sudo apt-get install -f
```

Go back to the SDK directory:

```
cd ..
```

Build Debian only:

```
./build.sh debian
```

Enter your sudo password when asked.

Older SDK packages need a Debian mirror fix; the current package has it built in. See [Fix for older SDK packages](../../../low-level-dev/linux-sdk.md#fix-for-older-sdk-packages).

Package the firmware:

```
./mkfirmware.sh
```

Flash the partition images (boards with eMMC) as in [Flash the separate partition images](#flash-the-separate-partition-images), with the same config file. Or make one image:

```
./build.sh updateimg
```

and flash `update.img` as in [Make and flash update.img](#make-and-flash-updateimg). Run `./mkfirmware.sh` before `./build.sh updateimg` and check that `update.img` has the current time.

After flashing, HDMI shows the Debian desktop. User name and password are both `linaro`.

The wiki has no instructions for making a TF card image for boards without eMMC.

### Build Ubuntu

The wiki has no instructions yet; it says a script will follow.

### Build only the kernel (eMMC boards)

A full build is slow and large. When you change only configuration, drivers or the device tree, build and flash only the kernel:

```
./build.sh kernel
```

Flash only `boot.img`: import the Linux config file in `RKDevTool.exe`, untick everything except `boot`, point `boot` at `boot.img` in the `kernel` directory, put the board in Loader mode and click "执行" (Run).

## Android 11 SDK

General reference: [Android SDK](../../../low-level-dev/android-sdk.md), which uses the non-repo SDK. This section uses the repo version.

### Download the SDK

From the [Downloads](../../../downloads.md) page: Baidu cloud drive, folder `第05章.【立创·泰山派】系统SDK` -> the Android SDK folder.

Files to download:

- SDK, repo version:
  ```
  tspi_android_sdk_repo_20240202.tar.gz
  ```
- Its checksum file:
  ```
  tspi_android_sdk_repo_20240202_md5sum.txt
  ```

The wiki saves them in an `android` directory on the Samba drive.

### Verify

The md5 must be `16936e9c6074ad753d50655ae53382ed`:

```
md5sum tspi_android_sdk_repo_20240202.tar.gz
16936e9c6074ad753d50655ae53382ed  tspi_android_sdk_repo_20240202.tar.gz
```

```
cat tspi_android_sdk_repo_20240202_md5sum.txt
16936e9c6074ad753d50655ae53382ed  tspi_android_sdk_repo_20240202.tar.gz
```

### Extract

Takes from minutes to about an hour. Afterwards `tspi_android_sdk_repo_20240202.tar.gz` can be deleted to save space.

```
$ tar -xzf tspi_android_sdk_repo_20240202.tar.gz
```

The result is a hidden `.repo` directory (`ls --all` shows it).

### Sync the code

Skip the packages you already installed for the Linux SDK.

```
sudo apt-get update
```

```
sudo apt-get install git -y
```

```
sudo apt install repo -y
```

```
sudo apt-get install python2.7
```

```
sudo apt-get install python3
```

```
 # set python2.7
 sudo update-alternatives --install /usr/bin/python python /usr/bin/python2.7 1
 # set python3.6
 sudo update-alternatives --install /usr/bin/python python /usr/bin/python3.6 2
```

```
sudo update-alternatives --config python
```

For Android, select Python 3.6:

```
$ sudo update-alternatives --config python
There are 2 choices for the alternative python (providing /usr/bin/python).

  Selection    Path                Priority   Status
------------------------------------------------------------
* 0            /usr/bin/python3.6   2         auto mode
  1            /usr/bin/python2.7   1         manual mode
  2            /usr/bin/python3.6   2         manual mode

Press <enter> to keep the current choice[*], or type selection number: 2
```

Sync:

```
.repo/repo/repo sync -l -j88
```

Switch to the board branch:

```
cd kernel/ && git clean -xdf && cd .. && repo forall -c "git checkout lckfb-tspi-v1.0.0"
```

`git clean -xdf` in `kernel` removes differences that would otherwise make the checkout fail (the wiki says a later SDK release fixes this). `repo forall -c "git checkout lckfb-tspi-v1.0.0"` then checks out the TaishanPi branch in every repository.

### Install build dependencies

```
sudo apt-get update && sudo apt-get install -y git python make openjdk-8-jdk git-core gnupg flex bison gperf build-essential zip curl zlib1g-dev libgl1-mesa-dev gcc-multilib g++-multilib libc6-dev-i386 lib32ncurses5-dev x11proto-core-dev libx11-dev lib32z1-dev libxml2-utils xsltproc unzip python bc imagemagick ccache schedtool libssl-dev libncursesw5-dbg libncursesw5-dev libncurses5 libncursesw5 libncursesada5-dev libncurses5-dbg libncurses5-dev libncursesada-doc libncursesada5 libncurses-dev libncurses-gst libncurses5-dev clang
```

### Full Android 11 build

Builds U-Boot, kernel and Android:

```
cd u-boot && ./make.sh rk3566 && cd ../kernel && make clean && make distclean && make ARCH=arm64 tspi_defconfig rk356x_evb.config android-11.config && make ARCH=arm64 tspi-rk3566-user-v10.img -j16 && cd .. && source build/envsetup.sh && lunch rk3566_tspi-userdebug && make installclean -j16 && make -j16 && ./mkimage.sh
```

The same power-domain dialog appears as for Linux: VCCIO4 and VCCIO6 at 1.8 V, all others 3.3 V. If no dialog appears, install `sudo apt install whiptail` and build again.

The first build took 4 h 26 min on the author's i7-9700 with 32 GB RAM. Later full builds without `make clean` take a few minutes.

Package the firmware:

```
 ./mkimage.sh
```

Check that the files carry the build time:

```
$ ls rockdev/Image-rk3566_tspi/ -l
```

Flash the partition images: get `Android_All_Config.cfg` from the [Downloads](../../../downloads.md) page (Baidu cloud drive, `第06章.【立创·泰山派】系统镜像` -> `【镜像】Android` -> `Android_All_Config.cfg`), import it in `RKDevTool.exe`, change the paths to the files on the Samba drive, put the board in Loader mode (hold REC, tap RST, release REC) and click "执行" (Run).

Or make one image. Run `./mkimage.sh` first so the firmware is current:

```
./build.sh -u
```

A new `update.img` appears. Flash it from the "升级固件" (Upgrade Firmware) tab as for Linux. After flashing, HDMI shows Android.

### Build only the kernel (eMMC boards)

After a successful full build, from the `kernel` directory:

```
make ARCH=arm64 BOOT_IMG=../rockdev/Image-rk3566_tspi/boot.img tspi-rk3566-user-v10.img -j72
```

Without a previous full build, from the `kernel` directory:

```
make ARCH=arm64 tspi_defconfig rk356x_evb.config android-11.config && make ARCH=arm64 tspi-rk3566-user-v10.img -j$(nproc) && cd .. && source build/envsetup.sh && lunch rk3566_tspi-userdebug && make installclean -j$(nproc) && make -j$(nproc) && ./mkimage.sh
```

Flash only `boot.img`: get `Android_Tspi_Kernel.cfg` from the [Downloads](../../../downloads.md) page (Baidu cloud drive, `第06章.【立创·泰山派】系统镜像` -> `【镜像】Android` -> `Android_Tspi_Kernel.cfg`), import it in `RKDevTool.exe`, untick everything except `boot`, point `boot` at `boot.img` in the `kernel` directory, put the board in Loader mode and click "执行" (Run).

## Build a single driver module

Works for Android and Linux, after a successful full build and flash. Rebuilding and flashing the kernel for one driver change is slow; build only the module and load it on the board. The example is the `my_touch` driver from [Touch driver](./touch-driver/index.md).

### Makefile

In a driver Makefile, `obj-y` builds into the kernel and `obj-m` builds a module. Usually a config variable decides this; here `my_touch` is set to a module in its own Makefile:

```
# obj-m builds a .ko module, obj-y builds into the kernel
obj-m        += my_touch.o
```

Build `my_touch.ko` only:

```
kernel$ make ARCH=arm64 -C . M=./drivers/input/touchscreen/my_touch
```

- `ARCH=arm64`: target is 64-bit ARM.
- `-C .`: the kernel source is the current directory.
- `M=./drivers/input/touchscreen/my_touch`: relative path of the module to build.

### Load my_touch.ko

Push the module to the board with [adb](../../adb.md) (Android example; the source path is the wiki author's Samba drive):

```
adb root && adb remount && adb push Z:\tspi\Android11_20231007\PublicVersion\kernel\drivers\input\touchscreen\my_touch\my_touch.ko /vendor/lib/modules
```

- `adb root`: get root on the device; writing `/vendor/lib/modules` needs it.
- `adb remount`: remount the file systems read-write.
- `adb push <local path> <device path>`: copy `my_touch.ko` to `/vendor/lib/modules`.

Open `adb shell` and load the module:

```
rk3566_tspi:/ # insmod /vendor/lib/modules/my_touch.ko
```

Check that it loaded:

```
rk3566_tspi:/ # lsmod
Module                  Size  Used by
my_touch               16384  0
bcmdhd               1175552  0
```
