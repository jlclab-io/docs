---
title: Linux SDK for the TaishanPi 4M
sidebar_label: Linux SDK
description: Get the vendor Linux SDK of the JLCLab TaishanPi 4M and build Buildroot or Debian images and kernels.
---

# Linux SDK

**Applies to:** vendor Linux SDK (Buildroot, Debian 12, Ubuntu 24), not Armbian · **Source:** [LCKFB wiki: Buildroot SDK](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/buildroot/sdk-setup.html), [LCKFB wiki: Buildroot image build](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/buildroot/image-compilation.html), [LCKFB wiki: Buildroot kernel build](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/buildroot/kernel-compilation.html), [LCKFB wiki: Debian 12 SDK](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/debian/sdk-setup.html), [LCKFB wiki: Debian 12 image build](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/debian/image-compilation.html), [LCKFB wiki: Debian 12 kernel build](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/debian/kernel-compilation.html)

One Linux SDK builds the Buildroot, Debian and Ubuntu images of the JLCLab
TaishanPi 4M; the configuration you choose decides which. The host is
Ubuntu 22.04 ([Build host](./build-host.md)). The wiki's build steps
below name the Buildroot and Debian configurations.

## Host requirements

The vendor's minimum for building Buildroot or Debian:

| | |
|---|---|
| CPU | 8 cores |
| RAM | 16 GB |
| Disk | 150 GB or more |
| OS | Ubuntu 22.04 |

LCKFB has not tried smaller hosts. The SDK has Linux kernel 6.1.141, the
device tree `tspi-4m.dts` and the kernel configs `tspi_4m_defconfig`,
`rk3588.config` and `rk3588_linux.config`.

## Get the SDK

The wiki describes downloading the SDK archive from the
[download center](../downloads.md). The file names carry a date; newer
archives may exist.

1. Install `pigz`:

   ```bash
   sudo apt-get update
   sudo apt install pigz
   ```

2. Check the parts of the split archive with the `_md5sum.txt` file that
   comes with them; every line must say `OK`:

   ```bash
   md5sum -c TaishanPi_4_rk3588_linux_sdk_*_md5sum.txt
   ```

3. Join and unpack. Replace `<date>` with the date in the file names:

   ```bash
   cat TaishanPi_4_rk3588_linux_sdk_<date>.tar.gz* > TaishanPi_4_rk3588_linux_sdk_<date>.tar.gz
   tar xf TaishanPi_4_rk3588_linux_sdk_<date>.tar.gz
   ```

4. Install the build dependencies:

   ```bash
   sudo apt-get update
   sudo apt-get install git ssh make gcc libssl-dev \
   liblz4-tool expect expect-dev g++ patchelf chrpath gawk texinfo chrpath \
   diffstat binfmt-support qemu-user-static live-build bison flex fakeroot \
   cmake gcc-multilib g++-multilib unzip device-tree-compiler ncurses-dev \
   bzip2 expat gpgv2 cpp-aarch64-linux-gnu libgmp-dev \
   libmpc-dev bc python-is-python3 python2 gettext libc6-dev libncurses-dev rsync
   sudo apt-get install clang-format   # on Ubuntu 22.04
   sudo apt install curl wget coreutils -y
   ```

5. Check `python3 --version` and `python2 --version`; install whichever
   is missing (`sudo apt install python3`, `sudo apt install python2`).
6. Configure git:

   ```bash
   git config --global user.name "your name"
   git config --global user.email "your email"
   git config --list
   ```

7. Check out the sources from the bundled `.repo`. The number after
   `-j` is the thread count of your host:

   ```bash
   cd ~/TaishanPi-4M-Linux/
   .repo/repo/repo sync -l -j16
   ```

### Buildroot download cache

If the Buildroot build fails because of network problems, LCKFB provides
the `dl` download cache as a separate archive. Check it, unpack it and
move it into the SDK:

```bash
md5sum -c TaishanPi_4_rk3588_linux_dl_md5sum.txt
tar xf TaishanPi_4_rk3588_linux_dl.tar.gz -C ~/
mv ~/dl ~/TaishanPi-4M-Linux/buildroot/
```

## Build an image

From the SDK root:

```bash
./build.sh lunch
```

Choose one of the four configurations by number. This writes, for
example, `tspi_4M_buildroot_defconfig` or `tspi_4M_debian_defconfig`
into `output/.config`. Then build everything:

```bash
./build.sh all
```

The result is `rockdev/update.img`. Flash it as a complete image
([Install a system](../getting-started/install-system.md)).
`./build.sh help` lists the other commands.

## Build only the kernel

Build `boot.img` and flash only that partition
([partition images](../getting-started/install-system.md#flash-partition-images)).

Buildroot:

```bash
cd TaishanPi-4M-Linux/
./build.sh tspi_4M_buildroot_defconfig
./build.sh kernel
```

Debian:

```bash
cd TaishanPi-4M-Linux/
./build.sh kernel-config
./build.sh kernel
```

The new `boot.img` is in `kernel-6.1/`.
