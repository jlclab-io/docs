---
title: Build the Linux SDK (kernel 6.1)
sidebar_label: Linux SDK, kernel 6.1
description: Unpack, sync and build the LCKFB kernel 6.1 Linux SDK for the TaishanPi 1M with Buildroot, Debian or Ubuntu 22.04.
---

# Build the Linux SDK (kernel 6.1)

**Applies to:** LCKFB Linux SDK (kernel 6.1) on an Ubuntu 22.04 build host · **Source:** [LCKFB wiki: Kernel 6.1 Linux system compilation](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/kernel6-1-linux-compilation.html)

The kernel 6.1 SDK for the JLCLab TaishanPi 1M builds Buildroot, Debian and Ubuntu images. Compared with the [kernel 4.19 SDK](./linux-sdk.md) it uses newer build scripts and toolchains. The wiki page is version 1.0 of 2026-04-02.

References listed by the wiki:

- `Rockchip_Developer_Guide_Linux_Software_CN.pdf`, on the vendor cloud drive (see [Downloads](../downloads.md)).
- [HDOC: RK3566 kernel 6.1 Ubuntu build](https://blog.hdochub.com/article/230.html)
- [HDOC: RK3566 kernel 6.1 build error log](https://blog.hdochub.com/article/219.html)

Beginners may want to work through the [Linux phone project](../app-development/projects/linux-phone/index.md) first.

## Build host

| Part | Minimum | Recommended |
|---|---|---|
| CPU | 4 cores, 2.0 GHz | 8 cores, 3.0 GHz |
| Memory | 8 GB | 16 GB or more |
| Disk | 100 GB free | 200 GB or more, SSD |
| Network | stable connection | 100 Mbit/s or faster, wired |

For a virtual machine: 4 to 8 cores, 8 to 16 GB of memory, a dynamically allocated disk of 100 GB or more on an SSD, bridged or NAT network.

Use Ubuntu 22.04 LTS as the host; older releases are not recommended:

```
NAME="Ubuntu"
VERSION="22.04.5 LTS (Jammy Jellyfish)"
ID=ubuntu
ID_LIKE=debian
PRETTY_NAME="Ubuntu 22.04.5 LTS"
VERSION_ID="22.04"
VERSION_CODENAME=jammy
UBUNTU_CODENAME=jammy
```

## Download the SDK

The SDK is on the vendor cloud drive (see [Downloads](../downloads.md)): `百度网盘` -> `第05章.【立创·泰山派】系统SDK` -> `【SDK】Linux-kernel6.1` -> `tspi_1m_linux_kernel6.1_sdk_xxxxxxxx`. Download the whole `tspi_1m_linux_kernel6.1_sdk_xxxxxxxx` folder. `xxxxxxxx` is the release date; take the latest. A built SDK is about 80 GB.

The archive is split into volumes (00, 01, 02 and so on) so that it fits cloud drive file size limits and a damaged volume can be downloaded again on its own. A damaged volume makes the extraction fail.

The folder contains:

| File | Purpose |
|---|---|
| `README.md` | What the SDK contains, quick start, how to verify it |
| `extract_sdk.sh` | Extraction script: checks the volumes, checks disk space, joins the volumes, unpacks and verifies the files |
| `rk3566_linux_sdk_xxxxxxxx.tar.xz.part.xx` | The SDK volumes. Keep them until the extraction has finished. |
| `file_checksums.sha256` | Checksums of the unpacked files, used by the script. Keep until done. |
| `sdk_parts_checksums.sha256` | SHA-256 checksums of the volumes, used by the script. Keep until done. |
| `sdk_parts_checksums.md5` | MD5 checksums of the volumes, for checking by hand |

## Unpack the SDK

Make sure there is enough disk space. Run `extract_sdk.sh` in the folder with the volumes; if it is not executable, run `chmod +x extract_sdk.sh` first.

Unpacking into the current folder (not recommended):

```
./extract_sdk.sh
```

Unpacking into a given directory (for example `./extract_sdk.sh /home/liguoyi/Desktop`):

```
./extract_sdk.sh <target-directory>
```

The wiki unpacks into `tspi_1m_linux_kernel6.1_sdk` one level up; the directory is created if missing:

```
./extract_sdk.sh ../tspi_1m_linux_kernel6.1_sdk
```

The script verifies every file. If all report OK the extraction is safe; if a file fails, download that volume again.

## Sync the sources

The unpacked SDK contains only `.repo`. Repo needs git and Python:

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

Register both Python versions, since some steps use Python 2 and others Python 3:

```
 # python2.7
 sudo update-alternatives --install /usr/bin/python python /usr/bin/python2.7 1
 # python3.6
 sudo update-alternatives --install /usr/bin/python python /usr/bin/python3.6 2
```

```
sudo update-alternatives --config python
```

The wiki selects Python 3.6 here:

```
$ sudo update-alternatives --config python
There are 2 choices for the alternative python (providing /usr/bin/python).

  Selection    Path                Priority   Status
------------------------------------------------------------
* 0            /usr/bin/python3.6   2         auto mode
  1            /usr/bin/python2.7   1         manual mode
  2            /usr/bin/python3.6   2         manual mode

Press <enter> to keep the current choice[*], or type selection number: 0
```

Sync:

```
.repo/repo/repo sync -l -j88
```

## SDK layout

```
cd tspi_linux_sdk_xxxxxxxx
```

```
ls
```

```
app        build.sh                debian  docs      hal     kernel-6.1  prebuilts  rkflash.sh  tools   yocto
buildroot  Copyright_Statement.md  device  external  kernel  Makefile    rkbin      rtos        u-boot
```

| Directory | Contents |
|---|---|
| `app` | Applications (qcamera, qfm, qplayer, settings and others) |
| `buildroot` | Buildroot root file system |
| `debian` | Debian root file system |
| `device/rockchip` | Board configurations, parameter files, build scripts |
| `external` | Third-party repositories (audio, video, network, recovery and others) |
| `kernel` | Linux 4.19 kernel (old) |
| `kernel-6.1` | Linux 6.1 kernel (new) |
| `prebuilts` | Cross toolchains |
| `rkbin` | Rockchip binaries and tools |
| `rockdev` | Build output; exists only after a build |
| `tools` | Tools for Linux and Windows |
| `u-boot` | U-Boot |
| `yocto` | Yocto root file system |

:::note
Differences from the kernel 4.19 SDK: the kernel is in `kernel-6.1` instead of `kernel`, the Ubuntu build scripts are in a separate `ubuntu` directory, and the build commands and environment variables differ.
:::

## Install build dependencies

```
sudo apt update && sudo apt full-upgrade
```

```
sudo apt-get install git ssh make gcc libssl-dev liblz4-tool expect \
g++ patchelf chrpath gawk texinfo diffstat binfmt-support \
qemu-user-static bison flex fakeroot cmake gcc-multilib \
g++-multilib unzip device-tree-compiler ncurses-dev \
libgucharmap-2-90-dev bzip2 expat gpgv2 cpp-aarch64-linux-gnu \
libgmp-dev libmpc-dev bc python3 python3-setuptools \
swig python3-dev gettext libc6-dev libncurses-dev rsync \
python-is-python3
```

## Build Buildroot

Buildroot is the default system:

```
./build.sh lunch:rockchip_rk3566_taishanpi_1m_v10_defconfig && ./build.sh
```

The firmware is written to `rockdev`; `update.img` is the complete image:

```
rockdev/
├── MiniLoaderAll.bin
├── boot.img
├── misc.img
├── parameter.txt
├── recovery.img
├── rootfs.img
├── uboot.img
├── userdata.img
├── oem.img
└── update.img
```

### host-make 4.3 download fails with 404

The build can stop because `sources.buildroot.net` no longer serves `make-4.3.tar.lz`:

```
2026-04-02T15:47:58 >>> host-make 4.3 Downloading
2026-04-02T15:47:58 wget --passive-ftp -nd -t 3 --no-check-certificate -O '/home/liguoyi/tspi-1m-linux-sdk/rk3566_rk3568_linux6.1_release/buildroot/output/rockchip_rk3566_taishanpi_1m_v10/rockchip_rk3566/build/.make-4.3.tar.lz.LnaaQP/output' 'https://sources.buildroot.net/make/make-4.3.tar.lz'
2026-04-02T15:47:58 --2026-04-02 15:47:58--  https://sources.buildroot.net/make/make-4.3.tar.lz
2026-04-02T15:47:58 Resolving sources.buildroot.net (sources.buildroot.net)... 172.67.72.56, 104.26.0.37, 104.26.1.37, ...
2026-04-02T15:47:58 Connecting to sources.buildroot.net (sources.buildroot.net)|172.67.72.56|:443... connected.
2026-04-02T15:47:59 HTTP request sent, awaiting response... 404 Not Found
2026-04-02T15:47:59 2026-04-02 15:47:59 ERROR 404: Not Found.
2026-04-02T15:47:59
2026-04-02T15:47:59 wget --passive-ftp -nd -t 3 --no-check-certificate -O '/home/liguoyi/tspi-1m-linux-sdk/rk3566_rk3568_linux6.1_release/buildroot/output/rockchip_rk3566_taishanpi_1m_v10/rockchip_rk3566/build/.make-4.3.tar.lz.yZ5XA6/output' 'https://sources.buildroot.net/make-4.3.tar.lz'
2026-04-02T15:47:59 --2026-04-02 15:47:59--  https://sources.buildroot.net/make-4.3.tar.lz
2026-04-02T15:47:59 Resolving sources.buildroot.net (sources.buildroot.net)... 104.26.0.37, 104.26.1.37, 172.67.72.56, ...
2026-04-02T15:47:59 Connecting to sources.buildroot.net (sources.buildroot.net)|104.26.0.37|:443... connected.
2026-04-02T15:47:59 HTTP request sent, awaiting response... 404 Not Found
2026-04-02T15:47:59 2026-04-02 15:47:59 ERROR 404: Not Found.
```

Download the file by hand and build again:

```
# 1. Go to the make directory in the download cache
cd buildroot/dl/make/

# 2. Download by hand from a working mirror, for example:
wget -O make-4.3.tar.lz https://ftp.gnu.org/gnu/make/make-4.3.tar.lz
# or the GitHub mirror
#wget -O make-4.3.tar.lz https://github.com/mirror/make/releases/download/make-4.3/make-4.3.tar.lz

# 3. Back to the SDK root
cd ../../../

# 4. Build again
./build.sh lunch:rockchip_rk3566_taishanpi_1m_v10_defconfig && ./build.sh
```

## Build Debian

```
./build.sh lunch:rockchip_rk3566_taishanpi_1m_v10_defconfig && RK_ROOTFS_SYSTEM=debian ./build.sh
```

## Build Ubuntu

Requirements:

- Ubuntu 22.04 LTS host.
- Access to the official Ubuntu package mirrors.
- At least 50 GB free.
- The SDK must have built Debian successfully at least once.

The wiki recommends building through the SDK as follows.

### Get the Ubuntu build scripts

In the SDK root:

```
git clone .repo/projects/ubuntu22.04-rootfs.git ubuntu
```

### Prepare the environment

```
cd /path/to/tspi_linux_sdk_xxxxxxxx/ubuntu
```

One-time setup:

```
sudo apt update && sudo apt full-upgrade && sudo ./host_check.sh && sudo pip3 install pyelftools && sudo ln -sf /usr/bin/python3 /usr/bin/python && sudo sed -i -e '/\%sudo/ c \%sudo ALL=(ALL) NOPASSWD: ALL' /etc/sudoers && sudo usermod -a -G sudo $USER && exec su - $USER
```

If this reports `sudo: ./host_check.sh: command not found`, run `chmod +x host_check.sh`. If a check fails, fix it as the script suggests and run the command again.

### Build the kernel packages

```
cd /path/to/tspi_linux_sdk_xxxxxxxx/kernel-6.1
```

```
make CROSS_COMPILE=aarch64-linux-gnu- ARCH=arm64 LOCALVERSION="" bindeb-pkg -j$(nproc)
```

This writes these packages to the SDK root:

- linux-headers-6.1.141_6.1.141-1_arm64.deb
- linux-image-6.1.141_6.1.141-1_arm64.deb
- linux-libc-dev_6.1.141-1_arm64.deb

### Build the desktop version

```
cd /path/to/tspi_linux_sdk_xxxxxxxx/ubuntu
```

```
GUI=desktop ./mk-base-ubuntu.sh && GUI=desktop ./mk-ubuntu-rootfs.sh && ./mk-image.sh
```

### Build the server version

```
GUI=console ./mk-base-ubuntu.sh && GUI=console ./mk-ubuntu-rootfs.sh && ./mk-image.sh
```

If a script is not executable:

```
sudo chmod +x ./mk-base-ubuntu.sh
sudo chmod +x ./mk-ubuntu-rootfs.sh
sudo chmod +x ./mk-image.sh
```

### Output

The `ubuntu` directory then contains:

- `ubuntu-jammy.img`: the image to flash.
- `binary/`: the unpacked root file system.

Flash `ubuntu-jammy.img` to the rootfs partition.
