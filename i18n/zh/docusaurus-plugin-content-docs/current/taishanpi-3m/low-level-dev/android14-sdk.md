---
title: Android 14 SDK
sidebar_label: Android 14 SDK
description: 获取 TaishanPi 3M 的 LCKFB Android 14 SDK，编译完整的 update.img，以及单独编译内核 boot.img。
---

# Android 14 SDK

**适用于：** LCKFB Android 14 SDK，不适用于 Armbian · **来源：**[LCKFB wiki：Android14系统SDK获取](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/android14/sdk-setup.html)、[LCKFB wiki：Android14镜像编译](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/android14/image-compilation.html)、[LCKFB wiki：Android14编译内核](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/android14/kernel-compilation.html)

本文介绍如何获取 JLCLab TaishanPi 3M 的 Android 14 SDK、编译完整镜像，以及单独编译内核。

所有命令都在 Ubuntu 22.04 主机上执行，主机搭建见[编译主机搭建](./host-setup.md)。

## 获取 SDK {#get-the-sdk}

获取 SDK 源码有两种方式：

1. （推荐）从 [GitHub 仓库](https://github.com/jlckfb/TaishanPi-manifests) 或 [Gitee 仓库](https://gitee.com/taishanpi/TaishanPi-manifests) 同步源码，用 `repo` 工具管理，之后在本地编译和开发。
2. （备用）从网盘（见[下载](../downloads.md)）下载 SDK 压缩包，解压后在本地使用。

### 方式一：从远程仓库同步源码 {#method-1-sync-from-the-remote-repository}

安装依赖：

```bash
sudo apt update && sudo apt install -y sudo curl ssh
```

设置 `sudo` 免密：

```bash
sudo sed -i -e '/\%sudo/ c \%sudo ALL=(ALL) NOPASSWD: ALL' /etc/sudoers && \
  sudo usermod -a -G sudo $USER
```

进入用来存放 SDK 的目录，运行：

```bash
curl -fsSL https://wiki.lckfb.com/storage/scripts/TaishanPi-manifests/install | bash -s -- -b android14/tspi-3-260416 -m github
```

:::tip
在中国访问 GitHub 不稳定时，把命令末尾的 `-m github` 换成 `-m gitee`，即可使用中国境内的 Gitee 镜像。
:::

脚本会安装相关工具并设置环境变量。询问是否同步源码时输入 `y`。完成后，SDK 源码位于当前目录下新建的文件夹中。

### 方式二：下载 SDK 压缩包 {#method-2-download-the-sdk-archive}

#### 下载压缩包 {#download-the-archive}

从网盘（见[下载](../downloads.md)）下载 Android SDK。压缩包名中的日期随版本变化，网盘中可能是更新的版本。

如果想直接下载到虚拟机中，可以先用 Samba 在 Windows 中映射虚拟机的共享目录（见[用 Samba 共享文件](./host-setup.md#share-files-with-samba)）。

#### 校验 MD5 {#check-the-md5-sums}

SDK 被分割成多个分卷（aa、ab、ac...），下载或传输中任何一个分卷损坏都会导致解压失败。校验：

```bash
md5sum -c file_*_md5sum.txt
```

所有文件都显示 `OK` 才说明完整。校验失败的分卷需要重新下载。

#### 解压 SDK {#extract-the-sdk}

所有分卷都为 `OK` 后解压：

```bash
cat $(ls -1 TaishanPi_3_rk3576_*_sdk_*.tar.gz?? | sort) | pigz -d | sudo tar -xvpf -
```

解压后会出现 `TaishanPi-3-Android14/` 文件夹。

#### 同步 SDK 源码 {#sync-the-sdk-sources}

进入该文件夹：

```bash
cd TaishanPi-3-Android14/
```

所有源码都记录在 `.repo` 文件夹中，各个 git 项目由 `repo` 管理。`tspi-sdk-init.sh` 脚本用来配置主机环境并同步出源码，它会安装编译 Android 14 SDK 所需的全部工具和依赖，运行不出错即可直接开始编译：

```bash
sudo ./tspi-sdk-init.sh
```

询问是否同步时按 `y`。同步完成后，源码位于 `TaishanPi-3-Android14/` 中。

## 编译镜像 {#build-the-image}

:::info 主机要求
编译 Android 14 的最低主机配置：

- `16核的CPU`
- `32GB的内存`
- `300GB+的存储空间`

LCKFB 没有试过更低的配置，低于此配置可能出现各种莫名其妙的错误。

- 主机系统：`Ubuntu22.04`
:::

:::info SDK 说明
- Linux 内核版本：`6.1.99`
- 设备树：`tspi-3m-rk3576`
:::

**0. 进入 SDK 根目录：**

```text
lckfb@leenixp:~/workspace/build/TaishanPi-3-Android14$ ls
Android.bp               RKTools    bootable        cts          device      javaenv.sh  libnativehelper  packages          restore_patches.sh  system     tspi-sdk-init.sh
BUILD                    WORKSPACE  bootstrap.bash  dalvik       external    kernel      mkcombinedroot   pdk               rkbin               test       u-boot
Copyright_Statement.pdf  art        build           developers   frameworks  kernel-6.1  mkimage.sh       platform_testing  rkst                toolchain  vendor
RKDocs                   bionic     build.sh        development  hardware    libcore     mkimage_ab.sh    prebuilts         sdk
```

**1. 设置环境变量：**

```bash
source build/envsetup.sh
```

`envsetup.sh` 用来初始化 Android 编译环境：

- **加载编译工具：** 把 Android 编译所需的工具和函数加载到当前 Shell。
- **设置环境变量：** 配置 `PATH`、`TARGET_PRODUCT` 等关键变量。
- **提供命令：** 提供 `lunch`、`mm` 等常用编译命令。
- **初始化构建系统：** 准备 Android 构建系统。

每次打开新的终端编译前都需要先执行这条命令。

**2. 选择产品配置：**

```bash
lunch tspi_3m-userdebug
```

- `tspi_3m-userdebug`：适用于 TaishanPi 3M 的 Android 14 产品，默认设备树为 `tspi-3m-rk3576.dts`，编译 userdebug 版本，用于开发调试，镜像体积稍大。
- `tspi_3m-user`：适用于 TaishanPi 3M 的 Android 14 产品，默认设备树为 `tspi-3m-rk3576.dts`，编译 user 版本，用于生产，镜像体积比 userdebug 版本小一点。

**3. 一键编译：**

```bash
./build.sh -UKAup -J$(nproc)
```

- `-U`：编译 U-Boot
- `-K`：编译 Kernel
- `-A`：编译 Android
- `-u`：生成 `update.img`
- `-p`：编译 packages 并安装到镜像中
- `-J`：多核编译，`$(nproc)` 会自动使用主机的最大线程数

其他参数：

- `-C`：build kernel with Clang
- `-o`：build OTA package
- `-v`：build android with 'user' or 'userdebug'
- `-d`：build kernel dts name
- `-V`：build version
- `-S`：spl-new

**4. 编译成功：**

生成的 `update.img` 位于 `rockdev/` 目录下，按[成品镜像烧录](../getting-started/install-system.md#full-image)中的方法烧录即可。

```text
...
Making update.img  OK.
Make update image ok!
...
$ ls -l rockdev/Image-tspi_3m/update.img
-rw-r--r-- 1 lckfb lckfb 2048946819 Nov 24 15:59 rockdev/Image-tspi_3m/update.img
```

## 编译内核 {#build-the-kernel}

整体编译 SDK 耗时很长。如果只修改了内核文件，可以单独编译内核生成 `boot.img`，再按[分散镜像烧录](../getting-started/install-system.md#partition-images)中的方法单独烧录。

:::warning
使用此方法的前提是已经完整编译过一次 SDK。
:::

原理：在 `kernel` 目录下，用新编译出的 `kernel.img` 和 `resource.img` 替换旧 `boot.img` 中的对应部分。

**0. 进入 `kernel-6.1/` 目录：**

```bash
cd kernel-6.1/
```

**1. 配置交叉编译工具链路径：**

```bash
export PATH=../prebuilts/clang/host/linux-x86/clang-r487747c/bin:$PATH
```

**2. 定义 alias：**

```bash
alias msk='make CROSS_COMPILE=aarch64-linux-gnu- LLVM=1 LLVM_IAS=1'
```

**3. 编译：**

```bash
msk ARCH=arm64 rockchip_defconfig android-14.config rk3576.config && \
msk ARCH=arm64 BOOT_IMG=../rockdev/Image-tspi_3m/boot.img tspi-3m-rk3576.img -j$(nproc)
```

**4. 编译成功：**

新的 `boot.img` 位于 `kernel-6.1/` 目录下，按[分散镜像烧录](../getting-started/install-system.md#partition-images)中的方法单独烧录即可。
