---
title: TaishanPi 4M 的 Android 14 SDK
sidebar_label: Android 14 SDK
description: 获取、编译并烧录 JLCLab TaishanPi 4M 的原厂 Android 14 SDK。
---

# Android 14 SDK {#android-14-sdk}

**适用于：** 原厂 Android 14 SDK，不适用于 Armbian · **来源：** [LCKFB wiki：Android 14 SDK 获取](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/android14/sdk-setup.html)、[LCKFB wiki：Android 14 镜像编译](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/android14/image-compilation.html)、[LCKFB wiki：Android 14 内核编译](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/android14/kernel-compilation.html)

主机是 Ubuntu 22.04（[编译主机](./build-host.md)）。

## 主机配置要求 {#host-requirements}

LCKFB 给出的 JLCLab TaishanPi 4M Android 14 编译最低配置：

| | |
|---|---|
| CPU | 16 核 |
| 内存 | 32 GB |
| 硬盘 | 300 GB 以上 |
| 系统 | Ubuntu 22.04 |

更低的配置 LCKFB 没有试过，可能会出现各种编译错误。SDK 的 Linux 内核版本是 6.1.99，设备树是 `tspi-4m.dts`。

## 获取 SDK {#get-the-sdk}

wiki 介绍的是从[下载中心](../downloads.md)下载 SDK 压缩包。文件名里带日期，可能已有更新的版本。

1. 安装 `pigz`：

   ```bash
   sudo apt-get update
   sudo apt install pigz
   ```

2. 建议用单独的目录存放 SDK。直接下载到 [Samba 共享](./build-host.md#samba-share)里可以省去复制。
3. 压缩包分成了多个分卷（aa、ab、ac……）。先校验，每一行都要显示 `OK`，否则重新下载对应的分卷：

   ```bash
   md5sum -c TaishanPi_4_rk3588_android14_sdk_*_md5sum.txt
   ```

4. 合并并解压。把 `<date>` 换成文件名里的日期：

   ```bash
   cat TaishanPi_4_rk3588_android14_sdk_<date>.tar.gz* > TaishanPi_4_rk3588_android14_sdk_<date>.tar.gz
   tar xf TaishanPi_4_rk3588_android14_sdk_<date>.tar.gz -C ~/
   ```

   解压后得到 `~/TSPI-4M-Android14`。

5. 安装编译依赖：

   ```bash
   sudo apt-get update
   sudo apt-get install git-core gnupg flex bison gperf build-essential zip curl zlib1g-dev gcc-multilib \
   g++-multilib libc6-dev-i386 lib32ncurses5-dev libx11-dev lib32z-dev ccache libgl1-mesa-dev \
   libxml2-utils xsltproc unzip python3-pyelftools device-tree-compiler libfdt-dev \
   libfdt1 libssl-dev liblz4-tool python3-dev libncurses5 make
   sudo apt install python2
   ```

6. 用 `python3 --version` 和 `python2 --version` 检查，缺哪个就装哪个（`sudo apt install python-is-python3`、`sudo apt install python2`）。然后把 Python 2 设为默认的 `python`：

   ```bash
   sudo rm -rf /usr/bin/python
   sudo ln -s /usr/bin/python2 /usr/bin/python
   ```

7. 配置 git：

   ```bash
   git config --global user.name "your name"
   git config --global user.email "your email"
   git config --list
   ```

8. 从自带的 `.repo` 同步出源码。`-j` 后面的数字是主机的线程数：

   ```bash
   cd ~/TSPI-4M-Android14/
   .repo/repo/repo sync -l -j16
   ```

   如果同步时报权限错误，把目录交给当前用户（用户名和用户组，通常同名）后再同步：

   ```bash
   sudo chown -R xxx:xxx ~/TSPI-4M-Android14
   .repo/repo/repo sync -l -j16
   ```

## 编译镜像 {#build-the-image}

在 SDK 根目录下：

```bash
source build/envsetup.sh
lunch tspi_4m-userdebug
./build.sh -UKAup -J$(nproc)
```

`envsetup.sh` 把 Android 编译工具和环境变量加载到当前 Shell，每开一个新终端都要先执行。这块板有两个 lunch 项，设备树都是 `tspi-4m.dts`：

| lunch 项 | 用途 |
|---|---|
| `tspi_4m-userdebug` | 开发调试，镜像大一些 |
| `tspi_4m-user` | 生产，镜像小一些 |

`build.sh` 参数：

| 参数 | 作用 |
|---|---|
| `-U` | 编译 U-Boot |
| `-K` | 编译内核 |
| `-A` | 编译 Android |
| `-u` | 生成 `update.img` |
| `-p` | 编译 packages 并装进镜像 |
| `-J` | 编译线程数，`$(nproc)` 用满所有线程 |
| `-C` | 用 Clang 编译内核 |
| `-o` | 生成 OTA 包 |
| `-v` | 编译 `user` 或 `userdebug` 版本 |
| `-d` | 内核设备树名 |
| `-V` | 编译版本 |
| `-S` | spl-new |

生成的镜像是 `rockdev/update.img`，按成品镜像烧录（[安装系统](../getting-started/install-system.md)）。

## 单独编译内核 {#build-only-the-kernel}

只改了内核就重编整个 SDK 太慢。可以单独编译内核，把新的 `kernel.img` 和 `resource.img` 替换进原有的 `boot.img`，再只烧录 `boot.img` 这个分区。前提是整个 SDK 已经完整编译过一次。

```bash
cd kernel-6.1/
export PATH=../prebuilts/clang/host/linux-x86/clang-r487747c/bin:$PATH
alias msk='make CROSS_COMPILE=aarch64-linux-gnu- LLVM=1 LLVM_IAS=1'
```

这几条命令只是准备好终端环境。LCKFB wiki 的页面到这里就结束了，没有写编译内核和重新打包 `boot.img` 的命令。要得到带内核改动的镜像，请[编译完整镜像](#build-the-image)。
