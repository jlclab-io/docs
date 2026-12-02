---
title: 编译 Linux SDK（4.19 内核）
sidebar_label: Linux SDK
description: 为 TaishanPi 1M 下载、同步并编译 4.19 内核的 LCKFB Linux SDK，生成 Buildroot、Debian 或手工制作的 Ubuntu 根文件系统。
---

# 编译 Linux SDK（4.19 内核） {#build-the-linux-sdk-kernel-419}

适用于：LCKFB Linux SDK（4.19 内核），Linux 电脑（编译主机）。来源：LCKFB wiki [Linux系统编译](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/linux-compilation.html)。

本页编译 JLCLab TaishanPi 1M 的 LCKFB Linux SDK。瑞芯微官方的 `Rockchip_Developer_Guide_Linux_Software_CN.pdf` 对 SDK 有详细说明，可在厂商网盘下载（见[下载](../downloads.md)）：`百度网盘` -> `第04章.【立创·泰山派】参考资料` -> `【瑞芯微】官方资料` -> `Linux`。新手可以先跟着更详细的[胖妞手机项目](../app-development/projects/linux-phone/index.md)。

## SDK 版本 {#sdk-versions}

| 日期 | 包 | 修改说明 |
|---|---|---|
| 2023-08-18 | `tspi_linux_sdk_20230916.tar.gz` | 初始版本 |
| 2026-11-16 | `tspi_linux_sdk_repo_20261116.tar.gz` | SDK 改为 repo 版：解压后从 `.repo` 目录同步源码。已内置 Debian 10（buster）镜像源修复，编译 Debian 无需手动修改。新增编译依赖 `time`（编译 recovery 需要）。 |

## 编译主机 {#build-host}

编译 Linux 对电脑的要求远低于 Android。wiki 在 Ubuntu 18.04.6 LTS 上编译：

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

如果你的环境编译不过，可以改用 [Docker 编译主机](./docker-build-host.md)，并跳过下面的依赖安装。

## 下载 SDK {#download-the-sdk}

SDK 在厂商网盘（见[下载](../downloads.md)）：`百度网盘` -> `第05章.【立创·泰山派】系统SDK` -> `【SDK】Linux-kernenl4.19` -> `带repo版本` -> `tspi_linux_sdk_repo_xxxxxxxx.tar.gz`。`xxxxxxxx` 为发布日期，目录中始终是最新版本。

把压缩包传到编译主机（samba、共享文件夹、sftp 等均可）。路径不能包含中文，且至少需要 100 GB 空间：编译完成后整个 SDK 约 80 GB。

## 解压 SDK {#unpack-the-sdk}

```
tar -xvzf tspi_linux_sdk_repo_20261116.tar.gz
```

`-z` 表示 gzip，`-x` 解压，`-v` 显示文件列表，`-f` 指定压缩包。

repo 版解压后只有一个隐藏的 `.repo` 目录：

```
$ ls --all
.  ..  .repo  tspi_linux_sdk_repo_20261116.tar.gz
```

:::warning
在完成下一步同步之前，SDK 目录看起来是空的。
:::

## 同步代码 {#sync-the-sources}

repo 需要 git 和 Python：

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

注册两个 Python 版本（同步代码用 Python 2，编译脚本用 Python 3）：

```
sudo update-alternatives --install /usr/bin/python python /usr/bin/python2.7 1
sudo update-alternatives --install /usr/bin/python python /usr/bin/python3.6 2
```

同步前切换到 Python 2.7：

```
sudo update-alternatives --config python
```

同步。`-j88` 为并发数，按自己的 CPU 调整。同步是从本地仓库检出源码，不需要联网，耗时几分钟到十几分钟。

```
.repo/repo/repo sync -l -j88
```

完成后 SDK 目录中就有完整的源码（app、buildroot、debian、kernel、u-boot 等）。

## SDK 目录 {#sdk-layout}

```
$ ls
app     buildroot  debian  device  docs  external  kernel  prebuilts  rkbin  tools  u-boot  yocto
build.sh  Makefile  mkfirmware.sh  envsetup.sh  rkflash.sh
```

- `app`：上层应用，如 qcamera、qfm、qplayer、settings。
- `buildroot`：基于 Buildroot 2018.02-rc3 的根文件系统。
- `debian`：基于 Debian 10 的根文件系统。
- `device/rockchip`：板级配置、Parameter 文件以及编译和打包脚本。
- `IMAGE`：每次编译的时间、XML、补丁和固件（编译后生成）。
- `external`：第三方仓库（音频、视频、网络、recovery 等）。
- `kernel`：4.4 或 4.19 内核代码。
- `prebuilts`：交叉编译工具链。
- `rkbin`：瑞芯微的二进制文件和工具。
- `rockdev`：编译输出的固件（编译后生成）。
- `tools`：Linux 和 Windows 下的常用工具。
- `u-boot`：基于 v2017.09 的 U-Boot。
- `yocto`：基于 Yocto gatesgarth 3.2 的根文件系统。

## 安装编译依赖 {#install-build-dependencies}

```
sudo apt-get install git ssh make gcc libssl-dev liblz4-tool expect \
g++ patchelf chrpath gawk texinfo chrpath diffstat binfmt-support \
qemu-user-static live-build bison flex fakeroot cmake gcc-multilib \
g++-multilib unzip device-tree-compiler ncurses-dev time
```

:::note
`time` 用于编译 recovery。Ubuntu 最小安装没有它，缺少时 recovery 编译会以 exit 127 退出。2026-11-16 之后的 SDK 必须安装。
:::

## 选择板级配置 {#select-the-board-configuration}

直接指定板级配置：

```
./build.sh device/rockchip/rk356x/BoardConfig-rk3566-tspi-v10.mk
```

或从列表中选择（wiki 中 `BoardConfig-rk3566-tspi-v10.mk` 为第 3 项）：

```
./build.sh lunch
```

确认配置已生效，输出中应是 tspi 的配置文件：

```
 ./build.sh -h kernel
```

## 编译 Buildroot {#build-buildroot}

### 全编译 {#full-build}

```
export RK_ROOTFS_SYSTEM=buildroot
```

```
./build.sh all         # 只编译模块代码（u-Boot，kernel，Rootfs，Recovery）
                                # 需要再执⾏./mkfirmware.sh 进⾏固件打包
```

`./build.sh all` 编译 U-Boot、内核、根文件系统和 recovery。首次编译会弹出 IO 电源域电压选择框：VCCIO4 和 VCCIO6 选 1.8V，其余都选 3V3。

然后打包固件：

```
./mkfirmware.sh
```

镜像输出到 `rockdev`：

```
root@lckfb:/home/lckfb_tspi/linux/tspi_linux_sdk_20230916/rockdev# ls
boot.img           misc.img  parameter.txt  rootfs.img  update.img
MiniLoaderAll.bin  oem.img   recovery.img   uboot.img   userdata.img
```

### 单独编译 {#build-parts-separately}

U-Boot：

```
#U-Boot编译命令
./build.sh uboot
#查看U-Boot详细编译命令
./build.sh -h uboot
```

内核：

```
#Kernel编译命令
./build.sh kernel
#查看Kernel详细编译命令
./build.sh -h kernel
```

Recovery（非必需，有些板级配置不设置）：

```
#Recovery编译命令
./build.sh recovery
#查看Recovery详细编译命令
./build.sh -h recovery
```

根文件系统。以下命令编译并打包 Buildroot 根文件系统，结果为 Buildroot 目录下 `output/rockchip_rk3566/images` 中的 `rootfs.ext4`：

```
./build.sh rootfs
```

单个 Buildroot 软件包，以 qplayer 为例：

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

## 编译 Debian {#build-debian}

:::warning
Debian 10（buster）已于 2024 年移出常规镜像源。2026-11-16 之前的 SDK 包编译 Debian 时会报 `Failed getting release file`、`please check your network connection` 等网络错误，改用 163 源也无效。2026-11-16 及之后的 SDK 已内置修复。旧包请看[旧版 SDK 的修复方法](#fix-for-older-sdk-packages)。
:::

选择 Debian（每打开一个新终端都要重新执行）：

```
export RK_ROOTFS_SYSTEM=debian
```

```
./build.sh all  # 只编译模块代码（u-Boot，kernel，Rootfs，Recovery）
                # 需要再执⾏./mkfirmware.sh 进⾏固件打包
```

首次编译时，VCCIO4 和 VCCIO6 选 1.8V，其余电源域都选 3V3。

只编译 Debian 根文件系统：

```
./build.sh debian
```

打包固件，镜像同样输出到 `rockdev`：

```
./mkfirmware.sh
```

```
root@lckfb:/home/lckfb_tspi/linux/tspi_linux_sdk_20230916/rockdev# ls
boot.img           misc.img  parameter.txt  rootfs.img  update.img
MiniLoaderAll.bin  oem.img   recovery.img   uboot.img   userdata.img
```

### 旧版 SDK 的修复方法 {#fix-for-older-sdk-packages}

只有 20261116 之前的 SDK 包需要。编译 Debian 会先后遇到两处网络错误，根因都是镜像源不再提供 Debian 10（中科大、163 等常规镜像都返回 404）。

第一处：`E: Failed getting release file http://mirrors.ustc.edu.cn/debian/dists/buster/Release`

修改 `debian/ubuntu-build-service/buster-desktop-arm64/configure`，把原来的 5 个 `--mirror-*` 参数（中科大地址）替换为下面 10 行，指向 Debian 官方归档站。其余参数不动。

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

第二处：bootstrap 能下载了，但在 `lb bootstrap_archive-keys` 阶段报 `http://deb.debian.org/debian buster 404`。这个地址不在 `configure` 中，而是 debootstrap 内置的默认地址，所以手动改 chroot 里的 `sources.list` 总会被还原。在执行过 `sudo dpkg -i ubuntu-build-service/packages/*` 之后，修改默认地址：

```
sudo sed -i 's|DEF_MIRROR="http://deb.debian.org/debian"|DEF_MIRROR="http://archive.debian.org/debian"|; s|DEF_HTTPS_MIRROR="https://deb.debian.org/debian"|DEF_HTTPS_MIRROR="https://archive.debian.org/debian"|' /usr/sbin/debootstrap
```

用 `grep DEF_MIRROR /usr/sbin/debootstrap` 确认修改生效，然后重新执行 `./build.sh debian`。

## 烧录 {#flash-the-build}

### 分散镜像 {#separate-images}

用 RKDevTool 烧录，方法见[安装系统](../getting-started/install-system.md)。从厂商网盘导入配置文件 `Tspi_Linux_config.cfg`（`百度网盘` -> `第05章.【立创·泰山派】系统SDK` -> `【SDK】Linux` -> `Tspi_Linux_config.cfg`），并把每个路径改成自己编译生成的文件。

### update.img {#updateimg}

生成或更新 `update.img`：

```
./build.sh updateimg
```

## 制作 Ubuntu 18.04 根文件系统 {#make-an-ubuntu-1804-root-file-system}

本节手工制作 Ubuntu 18.04 根文件系统。（wiki 列出了第二种“使用脚本”的方法，但没有内容。）

### 准备 {#prepare}

在编译主机上安装模拟器：

```
sudo apt-get install qemu-user-static
```

从 [cdimage.ubuntu.com](http://cdimage.ubuntu.com/ubuntu-base/releases/18.04/release/) 下载 `ubuntu-base-18.04.5-base-arm64.tar.gz`，解压到临时目录：

```
filex@filex-virtual-machine:~/ubuntu18_4$ mkdir temp
filex@filex-virtual-machine:~/ubuntu18_4$ tar -xpf ubuntu-base-18.04.5-base-arm64.tar.gz -C temp/
```

### 进入根文件系统 {#enter-the-root-file-system}

拷贝网络配置和模拟器：

```
filex@filex-virtual-machine:~/ubuntu18_4$ cp -b /etc/resolv.conf temp/etc/resolv.conf
```

```
filex@filex-virtual-machine:~/ubuntu18_4$ cp /usr/bin/qemu-aarch64-static temp/usr/bin/
```

创建挂载脚本：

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

18.04.5 必须这样挂载，否则 `apt-get update` 会如下报错：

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

### 安装软件包 {#install-packages}

在 chroot 中执行（此时 arm64 的 Ubuntu 在编译主机上以模拟方式运行）：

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

wiki 建议虚线以下的软件包都安装；`language-pack-en-base` 是生成 `/etc/network/interfaces` 所必需的。单独一行的 `wifi` 不是命令。

可选桌面：

```
root@filex-virtual-machine:/# apt-get install xubuntu-desktop
```

### 配置网络 {#configure-the-network}

:::note
校园网等网络环境下，编译主机可能只能用 NAT 模式联网。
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

### 添加用户 {#add-users}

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
wiki 创建的是用户 `lckfb`，设置密码时却写的是 `tspi`。两条命令请使用同一个用户名。
:::

退出 chroot 并卸载：

```
root@filex-virtual-machine:/# exit
```

```
filex@filex-virtual-machine:~/ubuntu18_4$ sudo bash rootfs-mount.sh -u temp
```

### 制作镜像 {#create-the-image}

查看 `temp` 的大小：

```
filex@filex-virtual-machine:~/ubuntu18_4$ sudo du -h --max-depth=1
3.5G ./temp
4.0K ./rootfs
3.5G .
```

制作镜像。`count`（单位 1 MB）要大于 `temp` 的大小：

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

`linuxroot.img` 就是最终的根文件系统镜像。

### 烧录 {#flash-it}

按上文在 RKDevTool 中导入 `Tspi_Linux_config.cfg`，把路径改成自己的编译输出，并把 `rootfs` 一项指向 `linuxroot.img`。
