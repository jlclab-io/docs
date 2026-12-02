---
title: Build the Linux SDK (kernel 4.19)
sidebar_label: Linux SDK
description: Download, sync and build the LCKFB Linux SDK with kernel 4.19 for the TaishanPi 1M, with Buildroot, Debian or a hand-made Ubuntu root file system.
---

# Build the Linux SDK (kernel 4.19)

Applies to: the LCKFB Linux SDK (kernel 4.19) on a Linux PC (build host). From the LCKFB wiki: [Linux system compilation](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/linux-compilation.html).

This page builds the LCKFB Linux SDK for the JLCLab TaishanPi 1M. Rockchip's own guide, `Rockchip_Developer_Guide_Linux_Software_CN.pdf`, covers the SDK in detail; it is on the vendor cloud drive (see [Downloads](../downloads.md)) under `百度网盘` -> `第04章.【立创·泰山派】参考资料` -> `【瑞芯微】官方资料` -> `Linux`. Beginners may prefer the step-by-step [Linux phone project](../app-development/projects/linux-phone/index.md).

## SDK versions

| Date | Package | Changes |
|---|---|---|
| 2023-08-18 | `tspi_linux_sdk_20230916.tar.gz` | First version |
| 2026-11-16 | `tspi_linux_sdk_repo_20261116.tar.gz` | The SDK is now a repo package: unpack, then sync the sources from the `.repo` directory. The Debian 10 (buster) mirror fix is built in, so the Debian build needs no manual changes. The `time` package is a new build dependency (needed for recovery). |

## Build host

A Linux build needs much less than Android. The wiki builds on Ubuntu 18.04.6 LTS:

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

If your host fails to build the SDK, use the [Docker build host](./docker-build-host.md) and skip the dependency section below.

## Download the SDK

The SDK is on the vendor cloud drive (see [Downloads](../downloads.md)): `百度网盘` -> `第05章.【立创·泰山派】系统SDK` -> `【SDK】Linux-kernenl4.19` -> `带repo版本` -> `tspi_linux_sdk_repo_xxxxxxxx.tar.gz`. `xxxxxxxx` is the release date; the folder always holds the latest release.

Copy the archive to the build host (samba, shared folder, sftp or similar). The path must not contain Chinese characters, and the disk needs at least 100 GB free: a fully built SDK is about 80 GB.

## Unpack the SDK

```
tar -xvzf tspi_linux_sdk_repo_20261116.tar.gz
```

`-z` is gzip, `-x` extract, `-v` list files, `-f` the archive name.

The repo package unpacks to a single hidden `.repo` directory:

```
$ ls --all
.  ..  .repo  tspi_linux_sdk_repo_20261116.tar.gz
```

:::warning
The SDK looks empty until you sync the sources in the next step.
:::

## Sync the sources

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
sudo apt-get install python3
```

Register both Python versions (the sync uses Python 2, the build scripts Python 3):

```
sudo update-alternatives --install /usr/bin/python python /usr/bin/python2.7 1
sudo update-alternatives --install /usr/bin/python python /usr/bin/python3.6 2
```

Select Python 2.7 for the sync:

```
sudo update-alternatives --config python
```

Sync. `-j88` is the number of parallel jobs; set it to suit your CPU. The sync checks out from the local repository and needs no network; it takes a few minutes to a quarter of an hour.

```
.repo/repo/repo sync -l -j88
```

Afterwards the SDK directory holds the full sources (app, buildroot, debian, kernel, u-boot and so on).

## SDK layout

```
$ ls
app     buildroot  debian  device  docs  external  kernel  prebuilts  rkbin  tools  u-boot  yocto
build.sh  Makefile  mkfirmware.sh  envsetup.sh  rkflash.sh
```

- `app`: applications such as qcamera, qfm, qplayer and settings.
- `buildroot`: root file system based on Buildroot 2018.02-rc3.
- `debian`: root file system based on Debian 10.
- `device/rockchip`: board configurations, parameter files and build and packaging scripts.
- `IMAGE`: build time stamps, XML, patches and firmware of each build (created by the build).
- `external`: third-party repositories (audio, video, network, recovery and others).
- `kernel`: kernel 4.4 or 4.19 sources.
- `prebuilts`: cross toolchains.
- `rkbin`: Rockchip binaries and tools.
- `rockdev`: build output (created by the build).
- `tools`: tools for Linux and Windows.
- `u-boot`: U-Boot based on v2017.09.
- `yocto`: root file system based on Yocto gatesgarth 3.2.

## Install build dependencies

```
sudo apt-get install git ssh make gcc libssl-dev liblz4-tool expect \
g++ patchelf chrpath gawk texinfo chrpath diffstat binfmt-support \
qemu-user-static live-build bison flex fakeroot cmake gcc-multilib \
g++-multilib unzip device-tree-compiler ncurses-dev time
```

:::note
`time` is needed to build recovery. A minimal Ubuntu install lacks it, and the recovery build then stops with exit code 127. SDK releases from 2026-11-16 on require it.
:::

## Select the board configuration

Either name the board configuration directly:

```
./build.sh device/rockchip/rk356x/BoardConfig-rk3566-tspi-v10.mk
```

or choose it from a list (the wiki shows `BoardConfig-rk3566-tspi-v10.mk` as entry 3):

```
./build.sh lunch
```

Check that the configuration is active; the output names the tspi configuration:

```
 ./build.sh -h kernel
```

## Build Buildroot

### Full build

```
export RK_ROOTFS_SYSTEM=buildroot
```

```
./build.sh all         # 只编译模块代码（u-Boot，kernel，Rootfs，Recovery）
                                # 需要再执⾏./mkfirmware.sh 进⾏固件打包
```

`./build.sh all` builds U-Boot, kernel, root file system and recovery. On the first build a dialog asks for the IO power domain voltages: choose 1.8 V for VCCIO4 and VCCIO6 and 3V3 for all others.

Then package the firmware:

```
./mkfirmware.sh
```

The images are written to `rockdev`:

```
root@lckfb:/home/lckfb_tspi/linux/tspi_linux_sdk_20230916/rockdev# ls
boot.img           misc.img  parameter.txt  rootfs.img  update.img
MiniLoaderAll.bin  oem.img   recovery.img   uboot.img   userdata.img
```

### Build parts separately

U-Boot:

```
#U-Boot编译命令
./build.sh uboot
#查看U-Boot详细编译命令
./build.sh -h uboot
```

Kernel:

```
#Kernel编译命令
./build.sh kernel
#查看Kernel详细编译命令
./build.sh -h kernel
```

Recovery (optional; some board configurations do not set it):

```
#Recovery编译命令
./build.sh recovery
#查看Recovery详细编译命令
./build.sh -h recovery
```

Root file system. This builds and packages the Buildroot root file system; the result is `rootfs.ext4` in `output/rockchip_rk3566/images` under the Buildroot directory:

```
./build.sh rootfs
```

Single Buildroot packages, for example qplayer:

```
SDK$make qplayer
```

```
SDK$make qplayer-rebuild
```

```
SDK$make qplayer-dirclean
或者
SDK$rm -rf /buildroot/output/rockchip_rk3566/build/qlayer-1.0
```

## Build Debian

:::warning
Debian 10 (buster) was moved off the regular mirrors in 2024. SDK packages older than 2026-11-16 fail the Debian build with network errors such as `Failed getting release file` or `please check your network connection`; switching to the 163 mirror does not help. SDK packages from 2026-11-16 on include the fix. For older packages, see [Fix for older SDK packages](#fix-for-older-sdk-packages).
:::

Select Debian (again in every new terminal):

```
export RK_ROOTFS_SYSTEM=debian
```

```
./build.sh all  # 只编译模块代码（u-Boot，kernel，Rootfs，Recovery）
                # 需要再执⾏./mkfirmware.sh 进⾏固件打包
```

On the first build, choose 1.8 V for VCCIO4 and VCCIO6 and 3V3 for all other power domains.

To build only the Debian root file system:

```
./build.sh debian
```

Package the firmware; the images go to `rockdev` as for Buildroot:

```
./mkfirmware.sh
```

```
root@lckfb:/home/lckfb_tspi/linux/tspi_linux_sdk_20230916/rockdev# ls
boot.img           misc.img  parameter.txt  rootfs.img  update.img
MiniLoaderAll.bin  oem.img   recovery.img   uboot.img   userdata.img
```

### Fix for older SDK packages

Only SDK packages before 20261116 need this. The Debian build hits two network errors, both because the mirrors no longer carry Debian 10 (USTC, 163 and other regular mirrors return 404).

First error: `E: Failed getting release file http://mirrors.ustc.edu.cn/debian/dists/buster/Release`

In `debian/ubuntu-build-service/buster-desktop-arm64/configure`, replace the five `--mirror-*` options (USTC addresses) with these ten lines, which point at the official Debian archive. Leave the other options alone.

```
 --mirror-bootstrap "http://archive.debian.org/debian" \
 --mirror-chroot "http://archive.debian.org/debian" \
 --mirror-chroot-security "http://archive.debian.org/debian-security" \
 --mirror-binary "http://archive.debian.org/debian" \
 --mirror-binary-security "http://archive.debian.org/debian-security" \
 --parent-mirror-bootstrap "http://archive.debian.org/debian" \
 --parent-mirror-chroot "http://archive.debian.org/debian" \
 --parent-mirror-chroot-security "http://archive.debian.org/debian-security" \
 --parent-mirror-binary "http://archive.debian.org/debian" \
 --parent-mirror-binary-security "http://archive.debian.org/debian-security" \
```

Second error: the bootstrap now downloads, but `lb bootstrap_archive-keys` fails with `http://deb.debian.org/debian buster 404`. That address is debootstrap's built-in default, not part of `configure`, which is why edits to `sources.list` inside the chroot keep being reverted. After `sudo dpkg -i ubuntu-build-service/packages/*` has run, change the default:

```
sudo sed -i 's|DEF_MIRROR="http://deb.debian.org/debian"|DEF_MIRROR="http://archive.debian.org/debian"|; s|DEF_HTTPS_MIRROR="https://deb.debian.org/debian"|DEF_HTTPS_MIRROR="https://archive.debian.org/debian"|' /usr/sbin/debootstrap
```

Check with `grep DEF_MIRROR /usr/sbin/debootstrap`, then run `./build.sh debian` again.

## Flash the build

### Separate images

Flash with RKDevTool as described in [Install a system](../getting-started/install-system.md). Import the configuration file `Tspi_Linux_config.cfg` from the vendor cloud drive (`百度网盘` -> `第05章.【立创·泰山派】系统SDK` -> `【SDK】Linux` -> `Tspi_Linux_config.cfg`) and change every path to your own build output.

### update.img

To create or refresh `update.img`:

```
./build.sh updateimg
```

## Make an Ubuntu 18.04 root file system

This section builds an Ubuntu 18.04 root file system by hand. (The wiki announces a second, script-based method but has no content for it.)

### Prepare

Install the emulator on the build host:

```
sudo apt-get install qemu-user-static
```

Download `ubuntu-base-18.04.5-base-arm64.tar.gz` from [cdimage.ubuntu.com](http://cdimage.ubuntu.com/ubuntu-base/releases/18.04/release/) and unpack it into a temporary directory:

```
filex@filex-virtual-machine:~/ubuntu18_4$ mkdir temp
filex@filex-virtual-machine:~/ubuntu18_4$ tar -xpf ubuntu-base-18.04.5-base-arm64.tar.gz -C temp/
```

### Enter the root file system

Copy the network configuration and the emulator:

```
filex@filex-virtual-machine:~/ubuntu18_4$ cp -b /etc/resolv.conf temp/etc/resolv.conf
```

```
filex@filex-virtual-machine:~/ubuntu18_4$ cp /usr/bin/qemu-aarch64-static temp/usr/bin/
```

Create a mount script:

```
filex@filex-virtual-machine:~/ubuntu18_4$ vim rootfs-mount.sh
```

```bash
#!/bin/bash

function mnt() {
    echo "MOUNTING"
    sudo mount -t proc /proc ${2}/proc
    sudo mount -t sysfs /sys ${2}/sys
    sudo mount -o bind /dev ${2}/dev

    sudo chroot ${2}
}

function umnt() {
    echo "UNMOUNTING"
    sudo umount ${2}/proc
    sudo umount ${2}/sys
    sudo umount ${2}/dev

}

if [ "$1" == "-m" ] && [ -n "$2" ] ;
then
    mnt $1 $2
elif [ "$1" == "-u" ] && [ -n "$2" ];
then
    umnt $1 $2
else
    echo ""
    echo "Either 1'st, 2'nd or both parameters were missing"
    echo ""
    echo "1'st parameter can be one of these: -m(mount) OR -u(umount)"
    echo "2'nd parameter is the full path of rootfs directory(with trailing '/')"
    echo ""
    echo "For example: ch-mount -m /media/sdcard/"
    echo ""
    echo 1st parameter : ${1}
    echo 2nd parameter : ${2}
fi
```

```
filex@filex-virtual-machine:~/ubuntu18_4$ sudo chmod +x rootfs-mount.sh
```

```
filex@filex-virtual-machine:~/ubuntu18_4$ sudo bash rootfs-mount.sh -m temp
```

With 18.04.5 this mount step is required; without it `apt-get update` fails like this:

```

Get:4 http://ports.ubuntu.com/ubuntu-ports bionic-security InRelease [88.7 kB]
0% [1 InRelease gpgv 242 kB]gpgv: Signature made Thu Apr 26 23:38:40 2018 UTC
gpgv:                using RSA key 3B4FE6ACC0B21F32
gpgv: Good signature from "Ubuntu Archive Automatic Signing Key (2012)
autolinkftpmaster@ubuntu.comautolink
"
terminate called after throwing an instance of 'std::runtime_error'
  what():  random_device::random_device(const std::string&)
qemu: uncaught target signal 6 (Aborted) - core dumped
Aborted (core dumped)
```

### Install packages

Inside the chroot (the arm64 Ubuntu now runs under emulation on the build host):

```
root@filex-virtual-machine:/# apt-get update
```

```
root@filex-virtual-machine:/# apt upgrade
```

```
root@filex-virtual-machine:/# apt install vim
root@filex-virtual-machine:/# apt install git
```

```
apt-get install ssh
apt-get install ethtool
apt-get install rsyslog
apt-get install bash-completion
apt-get install htop
apt-get install net-tools
apt-get install wireless-tools
apt-get install network-manager
apt-get install iputils-ping
--------下面建议必须装---------
apt-get install vim #语言包
apt-get install language-pack-en-base #这个必须要否则无法生成/etc/network/interfaces配网文件
apt-get install ifupdown
#ping
apt-get install inetutils-ping #串口
apt-get install cutecom #录音
apt-get install audacity #摄像头
apt-get install v4l-utils
apt-get install cheese #浏览器
apt-get install chromium-browser
wifi
apt-get install wpasupplicant
```

The wiki recommends installing everything below the dashed line; `language-pack-en-base` is needed to generate `/etc/network/interfaces`. The bare `wifi` line is not a command.

Optional desktop:

```
root@filex-virtual-machine:/# apt-get install xubuntu-desktop
```

### Configure the network

:::note
On campus networks and similar, the build host may only reach the internet in NAT mode.
:::

```
vim /etc/network/interfaces
source-directory /etc/network/interfaces.d #以太网
auto eth0
iface eth0 inet dhcp
#wifi
auto wlan0
iface wlan0 inet dhcp
wpa-conf /etc/wpa_config.conf
```

```
vim /etc/resolv.conf
nameserver 8.8.8.8
nameserver 114.114.114.114
```

### Add users

```
root@filex-virtual-machine:/# useradd -s '/bin/bash' -m -G adm,sudo lckfb
```

```
root@filex-virtual-machine:/# passwd tspi
```

```
root@filex-virtual-machine:/# passwd root
```

:::note
The wiki creates the user `lckfb` and then sets the password of `tspi`. Use the same name in both commands.
:::

Leave the chroot and unmount:

```
root@filex-virtual-machine:/# exit
```

```
filex@filex-virtual-machine:~/ubuntu18_4$ sudo bash rootfs-mount.sh -u temp
```

### Create the image

Check the size of `temp`:

```
filex@filex-virtual-machine:~/ubuntu18_4$ sudo du -h --max-depth=1
3.5G ./temp
4.0K ./rootfs
3.5G .
```

Create the image. Set `count` (in 1 MB blocks) larger than the size of `temp`:

```
mkdir rootfs
dd if=/dev/zero of=linuxroot.img bs=1M count=6000
mkfs.ext4 linuxroot.img
sudo mount linuxroot.img rootfs/
sudo cp -rfp temp/* rootfs/
sudo umount rootfs/
e2fsck -p -f linuxroot.img
resize2fs -M linuxroot.img
```

`linuxroot.img` is the finished root file system image.

### Flash it

Import `Tspi_Linux_config.cfg` in RKDevTool as above, set the paths to your build output, and point the `rootfs` entry at `linuxroot.img`.
