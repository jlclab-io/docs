---
title: Android 14 SDK
sidebar_label: Android 14 SDK
description: Get the LCKFB Android 14 SDK for the TaishanPi 3M, build the full update.img and rebuild only the kernel boot.img.
---

# Android 14 SDK

**Applies to:** LCKFB vendor SDK (Android 14). Not applicable to Armbian (Armbian has its own build system). Source: [LCKFB wiki: Android 14 system SDK](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/android14/sdk-setup.html), [LCKFB wiki: Android 14 image build](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/android14/image-compilation.html), [LCKFB wiki: Android 14 kernel build](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/android14/kernel-compilation.html)

How to get the Android 14 SDK for the JLCLab TaishanPi 3M, build a complete image, and rebuild only the kernel.

All commands run on an Ubuntu 22.04 host; see [Build host setup](./host-setup.md).

## Get the SDK {#get-the-sdk}

There are two ways to get the SDK sources:

1. (Recommended) Sync the sources from the [GitHub repository](https://github.com/jlckfb/TaishanPi-manifests) or the [Gitee repository](https://gitee.com/taishanpi/TaishanPi-manifests) with the `repo` tool, then build and develop locally.
2. (Fallback) Download the SDK archive from the cloud drive (see [Downloads](../downloads.md)), extract it and use it locally.

### Method 1: sync from the remote repository {#method-1-sync-from-the-remote-repository}

Install the dependencies:

```bash
sudo apt update && sudo apt install -y sudo curl ssh
```

Allow `sudo` without a password:

```bash
sudo sed -i -e '/\%sudo/ c \%sudo ALL=(ALL) NOPASSWD: ALL' /etc/sudoers && \
  sudo usermod -a -G sudo $USER
```

Change to the directory that will hold the SDK and run:

```bash
curl -fsSL https://wiki.lckfb.com/storage/scripts/TaishanPi-manifests/install | bash -s -- -b android14/tspi-3-260416 -m github
```

:::tip
If GitHub is slow or unreachable from China, replace `-m github` at the end of the command with `-m gitee` to use the Gitee mirror in China.
:::

The script installs the tools and sets the environment variables. When it asks whether to sync the sources, answer `y`. The SDK sources are then in a new folder in the current directory.

### Method 2: download the SDK archive {#method-2-download-the-sdk-archive}

#### Download the archive {#download-the-archive}

Download the Android SDK from the cloud drive (see [Downloads](../downloads.md)). The date in the archive name changes with each release; a newer version may be there.

To download straight into the virtual machine, map its share in Windows with Samba first ([Share files with Samba](./host-setup.md#share-files-with-samba)).

#### Check the MD5 sums {#check-the-md5-sums}

The SDK is split into several parts (aa, ab, ac...). If any part is damaged during download or transfer, extraction fails. Check them:

```bash
md5sum -c file_*_md5sum.txt
```

Every file must report `OK`. Download any part that fails again.

#### Extract the SDK {#extract-the-sdk}

When all parts are `OK`, extract:

```bash
cat $(ls -1 TaishanPi_3_rk3576_*_sdk_*.tar.gz?? | sort) | pigz -d | sudo tar -xvpf -
```

This creates the `TaishanPi-3-Android14/` folder.

#### Sync the SDK sources {#sync-the-sdk-sources}

Enter the folder:

```bash
cd TaishanPi-3-Android14/
```

All sources are recorded in the `.repo` folder; each git project is managed by `repo`. The `tspi-sdk-init.sh` script sets up the host and checks out the sources. It installs every tool and dependency the Android 14 SDK needs, so once it finishes without errors the build can start:

```bash
sudo ./tspi-sdk-init.sh
```

When it asks whether to sync, press `y`. When the sync is done, the sources are in `TaishanPi-3-Android14/`.

## Build the image {#build-the-image}

:::info Host requirements
Minimum host for building Android 14:

- `16-core CPU`
- `32 GB RAM`
- `300 GB+ storage`

Smaller hosts were not tried by LCKFB and may fail with unexplained errors.

- Host system: `Ubuntu22.04`
:::

:::info SDK facts
- Linux kernel version: `6.1.99`
- Device tree: `tspi-3m-rk3576`
:::

**0. Go to the SDK root:**

```text
lckfb@leenixp:~/workspace/build/TaishanPi-3-Android14$ ls
Android.bp               RKTools    bootable        cts          device      javaenv.sh  libnativehelper  packages          restore_patches.sh  system     tspi-sdk-init.sh
BUILD                    WORKSPACE  bootstrap.bash  dalvik       external    kernel      mkcombinedroot   pdk               rkbin               test       u-boot
Copyright_Statement.pdf  art        build           developers   frameworks  kernel-6.1  mkimage.sh       platform_testing  rkst                toolchain  vendor
RKDocs                   bionic     build.sh        development  hardware    libcore     mkimage_ab.sh    prebuilts         sdk
```

**1. Set up the environment:**

```bash
source build/envsetup.sh
```

`envsetup.sh` initializes the Android build environment:

- **Build tools:** loads the Android build tools and shell functions into the current shell.
- **Environment variables:** sets `PATH`, `TARGET_PRODUCT` and other key variables.
- **Commands:** provides `lunch`, `mm` and other build commands.
- **Build system:** prepares the Android build system.

Run it again in every new terminal before building.

**2. Select the product:**

```bash
lunch tspi_3m-userdebug
```

- `tspi_3m-userdebug`: Android 14 for the TaishanPi 3M, default device tree `tspi-3m-rk3576.dts`, userdebug build for development and debugging. The image is somewhat larger.
- `tspi_3m-user`: Android 14 for the TaishanPi 3M, default device tree `tspi-3m-rk3576.dts`, user build for production. The image is a little smaller than userdebug.

**3. Build everything:**

```bash
./build.sh -UKAup -J$(nproc)
```

- `-U`: build U-Boot
- `-K`: build the kernel
- `-A`: build Android
- `-u`: generate `update.img`
- `-p`: build the packages and install them into the image
- `-J`: number of parallel jobs; `$(nproc)` uses every thread the host has

Other options:

- `-C`: build kernel with Clang
- `-o`: build OTA package
- `-v`: build android with 'user' or 'userdebug'
- `-d`: build kernel dts name
- `-V`: build version
- `-S`: spl-new

**4. Result:**

The `update.img` image is under `rockdev/`. Flash it as described in [Full image](../getting-started/install-system.md#full-image).

![Terminal output at the end of the Android 14 build, listing rockdev/Image-tspi_3m/update.img](/img/taishanpi-3m/low-level-dev/android14-build-output.webp)

## Build the kernel {#build-the-kernel}

Rebuilding the whole SDK takes a long time. After changing only kernel files, build the kernel alone into a `boot.img` and flash only that image as described in [Partition images](../getting-started/install-system.md#partition-images).

:::warning
This method works only after the whole SDK has been built once.
:::

How it works: in the `kernel` directory, the newly built `kernel.img` and `resource.img` replace the ones in the old `boot.img`.

**0. Enter `kernel-6.1/`:**

```bash
cd kernel-6.1/
```

**1. Add the cross toolchain to the path:**

```bash
export PATH=../prebuilts/clang/host/linux-x86/clang-r487747c/bin:$PATH
```

**2. Define an alias:**

```bash
alias msk='make CROSS_COMPILE=aarch64-linux-gnu- LLVM=1 LLVM_IAS=1'
```

**3. Build:**

```bash
msk ARCH=arm64 rockchip_defconfig android-14.config rk3576.config && \
msk ARCH=arm64 BOOT_IMG=../rockdev/Image-tspi_3m/boot.img tspi-3m-rk3576.img -j$(nproc)
```

**4. Result:**

The new `boot.img` is in `kernel-6.1/`. Flash it alone as described in [Partition images](../getting-started/install-system.md#partition-images).
