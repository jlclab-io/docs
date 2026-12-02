---
title: TaishanPi 4M 的 Linux SDK
sidebar_label: Linux SDK
description: 获取 JLCLab TaishanPi 4M 的 LCKFB Linux SDK，编译 Buildroot 或 Debian 镜像和内核。
---

# Linux SDK {#linux-sdk}

**适用于：** LCKFB Buildroot、Debian 和 Ubuntu 镜像。**来源：** LCKFB wiki，Buildroot
[SDK 获取](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/buildroot/sdk-setup.html)、[镜像编译](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/buildroot/image-compilation.html)、[内核编译](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/buildroot/kernel-compilation.html)；Debian
[SDK 获取](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/debian/sdk-setup.html)、[镜像编译](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/debian/image-compilation.html)、[内核编译](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/debian/kernel-compilation.html)。

JLCLab TaishanPi 4M 的 Buildroot、Debian 和 Ubuntu 镜像由同一个 Linux SDK 编译，选择的配置决定编译哪个系统。主机是 Ubuntu 22.04（[编译主机](./build-host.md)）。LCKFB wiki 目前还没有 Ubuntu 的编译页面。

## 主机配置要求 {#host-requirements}

LCKFB 给出的 Buildroot 或 Debian 编译最低配置：

| | |
|---|---|
| CPU | 8 核 |
| 内存 | 16 GB |
| 硬盘 | 150 GB 以上 |
| 系统 | Ubuntu 22.04 |

更低的配置 LCKFB 没有试过。SDK 的 Linux 内核版本是 6.1.141，设备树是 `tspi-4m.dts`，内核配置文件是 `tspi_4m_defconfig`、`rk3588.config` 和 `rk3588_linux.config`。

## 获取 SDK {#get-the-sdk}

wiki 介绍的是从[下载中心](../downloads.md)下载 SDK 压缩包。文件名里带日期，可能已有更新的版本。

1. 安装 `pigz`：

   ```bash
   sudo apt-get update
   sudo apt install pigz
   ```

2. 校验分卷压缩包，每一行都要显示 `OK`：

   ```bash
   md5sum -c file_*_md5sum.txt
   ```

3. 合并并解压（LCKFB 的示例是 2026-11-19 的压缩包）：

   ```bash
   cat TaishanPi_4_rk3588_linux_sdk_20261119.tar.gz* > TaishanPi_4_rk3588_linux_sdk_20261119.tar.gz
   tar xf TaishanPi_4_rk3588_linux_sdk_*.tar.gz
   ```

4. 安装编译依赖：

   ```bash
   sudo apt-get update
   sudo apt-get install git ssh make gcc libssl-dev \
   liblz4-tool expect expect-dev g++ patchelf chrpath gawk texinfo chrpath \
   diffstat binfmt-support qemu-user-static live-build bison flex fakeroot \
   cmake gcc-multilib g++-multilib unzip device-tree-compiler ncurses-dev \
   bzip2 expat gpgv2 cpp-aarch64-linux-gnu libgmp-dev \
   libmpc-dev bc python-is-python3 python2 gettext libc6-dev libncurses-dev rsync
   sudo apt-get install clang-format   # Ubuntu 22.04 上还要装这个
   sudo apt install curl wget coreutils -y
   ```

5. 用 `python3 --version` 和 `python2 --version` 检查，缺哪个就装哪个（`sudo apt install python3`、`sudo apt install python2`）。
6. 配置 git：

   ```bash
   git config --global user.name "your name"
   git config --global user.email "your email"
   git config --list
   ```

7. 从自带的 `.repo` 同步出源码。`-j` 后面的数字是主机的线程数：

   ```bash
   cd ~/TaishanPi-4M-Linux/
   .repo/repo/repo sync -l -j16
   ```

### Buildroot 的 dl 文件 {#buildroot-download-cache}

如果 Buildroot 因为网络问题编译失败，LCKFB 单独提供了 `dl` 下载缓存压缩包。校验、解压后移进 SDK：

```bash
md5sum -c file_*_md5sum.txt
tar xf TaishanPi_4_rk3588_linux_dl.tar.gz -C ~/
mv ~/dl ~/TaishanPi-4M-Linux/buildroot/
```

## 编译镜像 {#build-an-image}

在 SDK 根目录下：

```bash
./build.sh lunch
```

输入数字，从四个配置里选一个。这一步会把配置（例如 `tspi_4M_buildroot_defconfig` 或 `tspi_4M_debian_defconfig`）写进 `output/.config`。然后一键编译：

```bash
./build.sh all
```

生成的镜像是 `rockdev/update.img`，按成品镜像烧录（[安装系统](../getting-started/install-system.md)）。`./build.sh help` 可以查看其他命令。

## 单独编译内核 {#build-only-the-kernel}

编译出 `boot.img`，只烧录这一个分区（[分散镜像](../getting-started/install-system.md#flash-partition-images)）。

Buildroot：

```bash
cd TaishanPi-4M-Linux/
./build.sh tspi_4M_buildroot_defconfig
./build.sh kernel
```

Debian：

```bash
cd TaishanPi-4M-Linux/
./build.sh kernel-config
./build.sh kernel
```

新的 `boot.img` 在 `kernel-6.1/` 目录下。
