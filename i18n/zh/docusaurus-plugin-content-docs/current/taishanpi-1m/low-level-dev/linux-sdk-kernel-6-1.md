---
title: 编译 Linux SDK（6.1 内核）
sidebar_label: Linux SDK（6.1 内核）
description: 为 TaishanPi 1M 解压、同步并编译 6.1 内核的 LCKFB Linux SDK，生成 Buildroot、Debian 或 Ubuntu 22.04。
---

# 编译 Linux SDK（6.1 内核） {#build-the-linux-sdk-kernel-61}

适用于：LCKFB 6.1 内核 Linux SDK，Linux 电脑（编译主机）。来源：LCKFB wiki [Kernel6.1 Linux系统编译](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/kernel6-1-linux-compilation.html)。

JLCLab TaishanPi 1M 的 6.1 内核 SDK 可以编译 Buildroot、Debian 和 Ubuntu 镜像。与 [4.19 内核 SDK](./linux-sdk.md) 相比，它使用更新的构建脚本和工具链。wiki 页面为 2026-04-02 的 v1.0 版本。

wiki 列出的参考资料：

- `Rockchip_Developer_Guide_Linux_Software_CN.pdf`，在厂商网盘（见[下载](../downloads.md)）。
- [HDOC：RK3566 Kernel 6.1 Ubuntu 编译](https://blog.hdochub.com/article/230.html)
- [HDOC：RK3566 Kernel 6.1 编译报错记录](https://blog.hdochub.com/article/219.html)

新手可以先完成[胖妞手机项目](../app-development/projects/linux-phone/index.md)，熟悉基本流程。

## 编译主机 {#build-host}

| 组件 | 最低配置 | 推荐配置 |
|---|---|---|
| CPU | 4 核 2.0GHz 以上 | 8 核 3.0GHz 以上 |
| 内存 | 8GB | 16GB 以上 |
| 硬盘 | 100GB 可用空间 | 200GB 以上 SSD |
| 网络 | 稳定网络连接 | 100Mbps 以上有线网络 |

使用虚拟机时：4 到 8 核，8GB 到 16GB 内存，100GB 以上动态分配的 SSD 硬盘，桥接或 NAT 网络。

主机请使用 Ubuntu 22.04 LTS，不建议使用过旧的版本：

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

## 下载 SDK {#download-the-sdk}

SDK 在厂商网盘（见[下载](../downloads.md)）：`百度网盘` -> `第05章.【立创·泰山派】系统SDK` -> `【SDK】Linux-kernel6.1` -> `tspi_1m_linux_kernel6.1_sdk_xxxxxxxx`。下载整个 `tspi_1m_linux_kernel6.1_sdk_xxxxxxxx` 文件夹。`xxxxxxxx` 为发布日期，请下载最新版。编译后的 SDK 约 80 GB。

压缩包被分成多个分卷（00、01、02……），以适应网盘的单文件大小限制，某个分卷损坏时也只需重新下载该分卷。任何一个分卷损坏都会导致解压失败。

文件夹内容：

| 文件 | 作用 |
|---|---|
| `README.md` | SDK 介绍：有什么、怎么快速开始、怎么校验 |
| `extract_sdk.sh` | 自动解压脚本：分卷校验、空间检查、合并分卷、解压、文件校验 |
| `rk3566_linux_sdk_xxxxxxxx.tar.xz.part.xx` | SDK 分卷。解压完成前不要删除。 |
| `file_checksums.sha256` | 解压后文件的校验值，脚本使用。解压完成前不要删除。 |
| `sdk_parts_checksums.sha256` | 分卷的 SHA-256 校验值，脚本使用。解压完成前不要删除。 |
| `sdk_parts_checksums.md5` | 分卷的 MD5 校验值，供手动校验 |

## 解压 SDK {#unpack-the-sdk}

确保磁盘空间足够。在分卷所在文件夹运行 `extract_sdk.sh`；如果无法执行，先运行 `chmod +x extract_sdk.sh`。

解压到当前文件夹（不建议）：

```
./extract_sdk.sh
```

解压到指定目录（例如 `./extract_sdk.sh /home/liguoyi/Desktop`）：

```
./extract_sdk.sh 要解压的目录
```

wiki 解压到上一层目录的 `tspi_1m_linux_kernel6.1_sdk`，目录不存在时会自动创建：

```
./extract_sdk.sh ../tspi_1m_linux_kernel6.1_sdk
```

脚本会校验所有文件。全部显示 OK 即可安全解压；有文件校验失败时，重新下载对应的分卷。

## 同步源码 {#sync-the-sources}

解压后只有 `.repo` 目录。repo 需要 git 和 Python：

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

注册两个 Python 版本，因为有些步骤用 Python 2，有些用 Python 3：

```
 $设置 python2.7
 sudo update-alternatives --install /usr/bin/python python /usr/bin/python2.7 1
 $设置 python3.6
 sudo update-alternatives --install /usr/bin/python python /usr/bin/python3.6 2
```

`$设置 ...` 这几行只是说明，不是命令。

```
sudo update-alternatives --config python
```

wiki 在这里选择 Python 3.6：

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

同步：

```
.repo/repo/repo sync -l -j88
```

## SDK 目录 {#sdk-layout}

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

| 目录 | 说明 |
|---|---|
| `app` | 上层应用（qcamera、qfm、qplayer、settings 等） |
| `buildroot` | Buildroot 根文件系统 |
| `debian` | Debian 根文件系统 |
| `device/rockchip` | 板级配置、Parameter 文件、编译脚本 |
| `external` | 第三方仓库（音频、视频、网络、recovery 等） |
| `kernel` | Linux 4.19 内核（旧版） |
| `kernel-6.1` | Linux 6.1 内核（新版） |
| `prebuilts` | 交叉编译工具链 |
| `rkbin` | 瑞芯微的二进制文件和工具 |
| `rockdev` | 编译输出目录，编译后才会出现 |
| `tools` | Linux/Windows 工具 |
| `u-boot` | U-Boot |
| `yocto` | Yocto 根文件系统 |

:::note
与 4.19 内核 SDK 的区别：内核目录由 `kernel` 变为 `kernel-6.1`，Ubuntu 构建脚本位于独立的 `ubuntu` 目录，构建命令和环境变量也不同。
:::

## 安装编译依赖 {#install-build-dependencies}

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

## 编译 Buildroot {#build-buildroot}

默认编译 Buildroot：

```
./build.sh lunch:rockchip_rk3566_taishanpi_1m_v10_defconfig && ./build.sh
```

固件输出到 `rockdev`，`update.img` 是完整的系统固件：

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

### host-make 4.3 下载 404 {#host-make-43-download-fails-with-404}

`sources.buildroot.net` 已不再提供 `make-4.3.tar.lz`，编译会中断：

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

手动下载后重新编译：

```
# 1. 去到dl库下的make目录
cd buildroot/dl/make/

# 2. 手动下载（找一个可用的镜像）
# 可以尝试其他镜像源，例如:
wget -O make-4.3.tar.lz https://ftp.gnu.org/gnu/make/make-4.3.tar.lz
# 或者使用 GitHub 镜像
#wget -O make-4.3.tar.lz https://github.com/mirror/make/releases/download/make-4.3/make-4.3.tar.lz

# 3. 回到SDK根目录下
cd ../../../

# 4. 重新编译
./build.sh lunch:rockchip_rk3566_taishanpi_1m_v10_defconfig && ./build.sh
```

## 编译 Debian {#build-debian}

```
./build.sh lunch:rockchip_rk3566_taishanpi_1m_v10_defconfig && RK_ROOTFS_SYSTEM=debian ./build.sh
```

## 编译 Ubuntu {#build-ubuntu}

要求：

- 主机为 Ubuntu 22.04 LTS。
- 能访问 Ubuntu 官方软件源。
- 至少 50GB 可用空间。
- SDK 至少成功编译过一次 Debian。

wiki 推荐通过 SDK 构建，步骤如下。

### 获取 Ubuntu 构建脚本 {#get-the-ubuntu-build-scripts}

在 SDK 根目录执行：

```
git clone .repo/projects/ubuntu22.04-rootfs.git ubuntu
```

### 配置环境 {#prepare-the-environment}

```
cd /path/to/tspi_linux_sdk_xxxxxxxx/ubuntu
```

一次性配置：

```
sudo apt update && sudo apt full-upgrade && sudo ./host_check.sh && sudo pip3 install pyelftools && sudo ln -sf /usr/bin/python3 /usr/bin/python && sudo sed -i -e '/\%sudo/ c \%sudo ALL=(ALL) NOPASSWD: ALL' /etc/sudoers && sudo usermod -a -G sudo $USER && exec su - $USER
```

如果提示 `sudo: ./host_check.sh：找不到命令`，执行 `chmod +x host_check.sh`。如有检测项未通过，按提示修复后重新执行。

### 生成内核 deb 包 {#build-the-kernel-packages}

```
cd /path/to/tspi_linux_sdk_xxxxxxxx/kernel-6.1
```

```
make CROSS_COMPILE=aarch64-linux-gnu- ARCH=arm64 LOCALVERSION="" bindeb-pkg -j$(nproc)
```

完成后在 SDK 根目录生成：

- linux-headers-6.1.141_6.1.141-1_arm64.deb
- linux-image-6.1.141_6.1.141-1_arm64.deb
- linux-libc-dev_6.1.141-1_arm64.deb

### 构建桌面版 {#build-the-desktop-version}

```
cd /path/to/tspi_linux_sdk_xxxxxxxx/ubuntu
```

```
GUI=desktop ./mk-base-ubuntu.sh && GUI=desktop ./mk-ubuntu-rootfs.sh && ./mk-image.sh
```

### 构建服务器版 {#build-the-server-version}

```
GUI=console ./mk-base-ubuntu.sh && GUI=console ./mk-ubuntu-rootfs.sh && ./mk-image.sh
```

如果脚本没有执行权限：

```
sudo chmod +x ./mk-base-ubuntu.sh
sudo chmod +x ./mk-ubuntu-rootfs.sh
sudo chmod +x ./mk-image.sh
```

### 构建输出 {#output}

`ubuntu` 目录下会生成：

- `ubuntu-jammy.img`：可直接烧录的镜像。
- `binary/`：未打包的根文件系统目录。

把 `ubuntu-jammy.img` 烧录到 rootfs 分区即可。
