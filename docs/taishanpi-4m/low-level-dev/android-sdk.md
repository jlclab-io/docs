---
title: Android 14 SDK for the TaishanPi 4M
sidebar_label: Android 14 SDK
description: Get, build and flash the vendor Android 14 SDK of the JLCLab TaishanPi 4M.
---

# Android 14 SDK

**Applies to:** vendor Android 14 SDK, not Armbian · **Source:** [LCKFB wiki: Android 14 SDK](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/android14/sdk-setup.html), [LCKFB wiki: Android 14 image build](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/android14/image-compilation.html), [LCKFB wiki: Android 14 kernel build](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/android14/kernel-compilation.html)

The host is Ubuntu 22.04 ([Build host](./build-host.md)).

## Host requirements

The vendor's minimum for building Android 14 for the JLCLab TaishanPi 4M:

| | |
|---|---|
| CPU | 16 cores |
| RAM | 32 GB |
| Disk | 300 GB or more |
| OS | Ubuntu 22.04 |

LCKFB has not tried smaller hosts and expects build errors on them. The
SDK has Linux kernel 6.1.99 and the device tree `tspi-4m.dts`.

## Get the SDK

The wiki describes downloading the SDK archive from the
[download center](../downloads.md). The file names carry a date; newer
archives may exist.

1. Install `pigz`:

   ```bash
   sudo apt-get update
   sudo apt install pigz
   ```

2. Keep the SDK in a folder of its own. Downloading straight into the
   [Samba share](./build-host.md#samba-share) saves a copy step.
3. The archive is split into parts (aa, ab, ac, ...). Check them; every
   line must say `OK`, otherwise download that part again:

   ```bash
   md5sum -c TaishanPi_4_rk3588_android14_sdk_*_md5sum.txt
   ```

4. Join and unpack. Replace `<date>` with the date in the file names:

   ```bash
   cat TaishanPi_4_rk3588_android14_sdk_<date>.tar.gz* > TaishanPi_4_rk3588_android14_sdk_<date>.tar.gz
   tar xf TaishanPi_4_rk3588_android14_sdk_<date>.tar.gz -C ~/
   ```

   This creates `~/TSPI-4M-Android14`.

5. Install the build dependencies:

   ```bash
   sudo apt-get update
   sudo apt-get install git-core gnupg flex bison gperf build-essential zip curl zlib1g-dev gcc-multilib \
   g++-multilib libc6-dev-i386 lib32ncurses5-dev libx11-dev lib32z-dev ccache libgl1-mesa-dev \
   libxml2-utils xsltproc unzip python3-pyelftools device-tree-compiler libfdt-dev \
   libfdt1 libssl-dev liblz4-tool python3-dev libncurses5 make
   sudo apt install python2
   ```

6. Check `python3 --version` and `python2 --version`. If either is
   missing, install it (`sudo apt install python-is-python3`,
   `sudo apt install python2`). Then make Python 2 the default
   `python`:

   ```bash
   sudo rm -rf /usr/bin/python
   sudo ln -s /usr/bin/python2 /usr/bin/python
   ```

7. Configure git:

   ```bash
   git config --global user.name "your name"
   git config --global user.email "your email"
   git config --list
   ```

8. Check out the sources from the bundled `.repo`. The number after
   `-j` is the thread count of your host:

   ```bash
   cd ~/TSPI-4M-Android14/
   .repo/repo/repo sync -l -j16
   ```

   If the sync fails with a permission error, give the folder to your
   user (user name and group, usually the same) and sync again:

   ```bash
   sudo chown -R xxx:xxx ~/TSPI-4M-Android14
   .repo/repo/repo sync -l -j16
   ```

## Build the image

From the SDK root:

```bash
source build/envsetup.sh
lunch tspi_4m-userdebug
./build.sh -UKAup -J$(nproc)
```

`envsetup.sh` loads the Android build tools and variables into the
shell; run it in every new terminal. The two lunch targets for the board,
both with the device tree `tspi-4m.dts`:

| Target | Use |
|---|---|
| `tspi_4m-userdebug` | development; larger image |
| `tspi_4m-user` | production; smaller image |

`build.sh` options:

| Option | Builds |
|---|---|
| `-U` | U-Boot |
| `-K` | kernel |
| `-A` | Android |
| `-u` | `update.img` |
| `-p` | packages, installed into the image |
| `-J` | number of build jobs; `$(nproc)` uses every thread |
| `-C` | kernel with Clang |
| `-o` | OTA package |
| `-v` | `user` or `userdebug` build |
| `-d` | kernel device tree name |
| `-V` | build version |
| `-S` | spl-new |

The result is `rockdev/update.img`. Flash it as a complete image
([Install a system](../getting-started/install-system.md)).

## Build only the kernel

Rebuilding the whole SDK for a kernel change is slow. Instead, build the
kernel and replace `kernel.img` and `resource.img` inside the existing
`boot.img`, then flash only `boot.img` as a partition image. The whole
SDK must have been built once before.

```bash
cd kernel-6.1/
export PATH=../prebuilts/clang/host/linux-x86/clang-r487747c/bin:$PATH
alias msk='make CROSS_COMPILE=aarch64-linux-gnu- LLVM=1 LLVM_IAS=1'
```

These commands only prepare the terminal. The LCKFB wiki page ends here, without
the commands that build the kernel and repack `boot.img`. To get an image with
your kernel change, build the [whole image](#build-the-image).
