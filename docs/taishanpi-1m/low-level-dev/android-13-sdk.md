---
title: Build the Android 13 SDK
sidebar_label: Android 13 SDK
description: Unpack, sync and build the LCKFB Android 13 SDK (kernel 5.10) for the TaishanPi 1M.
---

# Build the Android 13 SDK

**Applies to:** LCKFB Android 13 SDK (kernel 5.10) on an Ubuntu 22.04 build host · **Source:** [LCKFB wiki: Android 13 SDK compilation](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/android-13-sdk-compilation.html)

This page builds the LCKFB Android 13 SDK for the JLCLab TaishanPi 1M.

## Build host

Android needs a powerful host, above all memory: with too little memory the build fails, while a slower CPU only makes it take longer. For Android 13 the wiki gives this minimum (lower configurations were not tried and may fail in odd ways):

- 32 CPU cores
- 32 GB of memory
- 400 GB of storage
- Ubuntu 22.04

The wiki's host:

```
PRETTY_NAME="Ubuntu 22.04.5 LTS"
NAME="Ubuntu"
VERSION_ID="22.04"
VERSION="22.04.5 LTS (Jammy Jellyfish)"
VERSION_CODENAME=jammy
ID=ubuntu
ID_LIKE=debian
HOME_URL="https://www.ubuntu.com/"
SUPPORT_URL="https://help.ubuntu.com/"
BUG_REPORT_URL="https://bugs.launchpad.net/ubuntu/"
PRIVACY_POLICY_URL="https://www.ubuntu.com/legal/terms-and-policies/privacy-policy"
UBUNTU_CODENAME=jammy
```

## SDK facts

- Linux kernel: `5.10`
- Device tree: `tspi-rk3566-user-v10-linux`
- Kernel configuration: `rockchip_defconfig` `android-13.config` `rk356x.config`

## Download the SDK

The SDK is on the vendor cloud drive (see [Downloads](../downloads.md)): `百度网盘` -> `第05章.【立创·泰山派】系统SDK` -> `【SDK】Android13` -> `tspi_1m_android13_kernel5.10_sdk_xxxxxxxx`. Download the whole folder.

The archive is split into volumes (00, 01, 02 and so on) so that it fits cloud drive file size limits and a damaged volume can be downloaded again on its own. A damaged volume makes the extraction fail.

| File | Purpose |
|---|---|
| `README.md` | What the SDK contains, quick start, how to verify it |
| `extract_sdk.sh` | Extraction script: checks the volumes, checks disk space, joins the volumes, unpacks and verifies the files |
| `rk3566_tspi_1m_android13_sdk_xxxxxxxx.tar.xz.part.xx` | The SDK volumes. Keep them until the extraction has finished. |
| `file_checksums.sha256` | Checksums of the unpacked files, used by the script. Keep until done. |
| `sdk_parts_checksums.sha256` | SHA-256 checksums of the volumes, used by the script. Keep until done. |
| `sdk_parts_checksums.md5` | MD5 checksums of the volumes, for checking by hand |

## Unpack the SDK

Make sure there is enough disk space. Run `extract_sdk.sh` in the folder with the volumes.

Unpacking into the current folder (not recommended):

```
./extract_sdk.sh
```

Unpacking into a given directory (for example `./extract_sdk.sh /home/liguoyi/Desktop`):

```
./extract_sdk.sh <target-directory>
```

The wiki unpacks one level up:

```
./extract_sdk.sh ../
```

The script verifies every file. If all report OK the extraction is safe; if a file fails, download that volume again.

### Unpack by hand

Without the script, verify the volumes first:

```
sha256sum -c sdk_parts_checksums.sha256
```

Then join and unpack:

```
# Join all volumes
cat rk3566_tspi_1m_android13_sdk_*.tar.xz.part.* > combined.tar.xz

# Unpack
xz -d combined.tar.xz
tar -xf combined.tar

# Remove the archive if no longer needed
rm combined.tar
```

`extract_sdk.sh` ships with the SDK; its source is also on the [wiki page](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/android-13-sdk-compilation.html). It checks the volumes against `sdk_parts_checksums.sha256`, checks that there is three times the archive size free, joins and unpacks the volumes into the target directory (default `./extracted_sdk`), and checks the result against `file_checksums.sha256`.

## Sync the sources with the script

The unpacked SDK is a hidden `.repo` directory (list it with `ls -all`). All sources are recorded there and managed by repo; they have to be synced out.

The wiki provides `tspi-sdk-init.sh`. It sets the APT mirror, installs every tool and dependency needed to build this SDK, configures the system, checks the environment and syncs the SDK. When it finishes without errors, the SDK is ready to build.

```
# Create the script and paste the tspi-sdk-init.sh source into it
nano tspi-sdk-init.sh
# Make it executable
chmod +x tspi-sdk-init.sh
# Run it
sudo ./tspi-sdk-init.sh
```

Copy the script source from the section "脚本方法同步 SDK 源码" (sync the SDK with a script) on the [wiki page](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/android-13-sdk-compilation.html), paste it into the file, make it executable and run it with `sudo` in the SDK directory. The script checks for Ubuntu 22.04 on x86_64 and for enough disk space, switches APT to the CERNET mirror, installs the build packages, builds live-build from source, enables QEMU aarch64 binfmt support, sets the time zone to Asia/Shanghai, and finally offers to run `.repo/repo/repo sync -l` and returns the files to your user.

## Sync the sources by hand

Repo needs git and Python:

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

Register both Python versions:

```
 # python2.7
 sudo update-alternatives --install /usr/bin/python python /usr/bin/python2.7 1
 # python3.6
 sudo update-alternatives --install /usr/bin/python python /usr/bin/python3.6 2
```

```
sudo update-alternatives --config python
```

Select Python 2.7:

```
$ sudo update-alternatives --config python
There are 2 choices for the alternative python (providing /usr/bin/python).

  Selection    Path                Priority   Status
------------------------------------------------------------
* 0            /usr/bin/python3.6   2         auto mode
  1            /usr/bin/python2.7   1         manual mode
  2            /usr/bin/python3.6   2         manual mode

Press <enter> to keep the current choice[*], or type selection number: 1
```

Sync:

```
.repo/repo/repo sync -l -j88
```

If this fails, run it with Python 3: `python3 .repo/repo/repo sync -l -j88`

## Install build dependencies

```
sudo apt-get update && sudo apt-get install -y git python make openjdk-8-jdk git-core gnupg flex bison gperf build-essential zip curl zlib1g-dev libgl1-mesa-dev gcc-multilib g++-multilib libc6-dev-i386 lib32ncurses5-dev x11proto-core-dev libx11-dev lib32z1-dev libxml2-utils xsltproc unzip python bc imagemagick ccache schedtool libssl-dev libncursesw5-dbg libncursesw5-dev libncurses5 libncursesw5 libncursesada5-dev libncurses5-dbg libncurses5-dev libncursesada-doc libncursesada5 libncurses-dev libncurses-gst libncurses5-dev clang
```

## Build the image

The SDK root:

```
liguoyi@wucaicheng-X99:~/EX_DISK_2T/tspi-1m-android13-sdk/rk3566_tspi_1m_android13_sdk$ ls
Android.bp  bootable        BUILD     dalvik       device      hardware    kernel-5.10      mkcombinedroot  packages          prebuilts           RKDocs   sdk     toolchain  vendor
art         bootstrap.bash  build.sh  developers   external    javaenv.sh  libcore          mkimage_ab.sh   pdk               restore_patches.sh  rkst     system  tools      WORKSPACE
bionic      build           cts       development  frameworks  kernel      libnativehelper  mkimage.sh      platform_testing  rkbin               RKTools  test    u-boot
```

### 1. Set up the environment

```
source build/envsetup.sh
```

This loads the Android build tools and functions into the shell, sets variables such as `PATH` and `TARGET_PRODUCT`, and provides commands such as `lunch` and `mm`. Run it in every new terminal.

### 2. Select the target

```
lunch rk3566_tspi_1m-userdebug
```

- `rk3566_tspi_1m-userdebug`: Android 13 for the TaishanPi 1M with its expansion board, device tree `tspi-rk3566-user-v10-linux.dts`, userdebug build for development (larger image).
- `rk3566_tspi_1m-user`: same hardware and device tree, user build for production (slightly smaller image).

### 3. Build

```
./build.sh -AUCKu -J$(nproc)
```

- `-U`: build U-Boot
- `-K`: build the kernel
- `-A`: build Android
- `-u`: create `update.img`
- `-p`: build packages and install them into the image
- `-J`: number of parallel jobs; `$(nproc)` uses all host threads

Other options: `-C` build the kernel with Clang, `-o` build an OTA package, `-v` build Android as `user` or `userdebug`, `-d` kernel device tree name, `-V` build version, `-S` spl-new.

```
liguoyi@wucaicheng-X99:~/EX_DISK_2T/tspi-1m-android13-sdk/rk3566_tspi_1m_android13_sdk$ ./build.sh --help
./build.sh: illegal option -- -
USAGE: [-U] [-CK] [-A] [-p] [-o] [-u] [-v VERSION_NAME]
No ARGS means use default build option
WHERE: -U = build uboot
       -C = build kernel with Clang
       -K = build kernel
       -A = build android
       -p = will build packaging in IMAGE
       -o = build OTA package
       -u = build update.img
       -v = build android with 'user' or 'userdebug'
       -d = huild kernel dts name
       -V = build version
       -J = build jobs
```

### 4. Result

`update.img` is in the SDK's `rockdev/` directory. Flash it as described in [Install a system](../getting-started/install-system.md).
