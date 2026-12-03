---
title: Ubuntu 24 SDK
sidebar_label: Ubuntu 24 SDK
description: 获取 TaishanPi 3M 的 LCKFB Linux SDK，编译 Ubuntu 24 的 update.img，以及单独编译内核 boot.img。
---

# Ubuntu 24 SDK

**适用于：** LCKFB Ubuntu 24 SDK，不适用于 Armbian · **来源：**[LCKFB wiki：Ubuntu24系统SDK获取](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/ubuntu24/sdk-setup.html)、[LCKFB wiki：Ubuntu24镜像编译](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/ubuntu24/image-compilation.html)、[LCKFB wiki：Ubuntu24编译内核](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/ubuntu24/kernel-compilation.html)

本文介绍如何获取 JLCLab TaishanPi 3M 的 Linux SDK、编译完整的 Ubuntu 24 镜像，以及单独编译内核。

:::info
Buildroot、Debian 12 和 Ubuntu 24 共用一个 SDK。一个 Linux SDK 中包含这三个系统，编译时选择的配置决定编译哪个系统。另见 [Debian 12 SDK](./debian12-sdk.md) 和 [Buildroot SDK](./buildroot-sdk.md)。
:::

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
curl -fsSL https://wiki.lckfb.com/storage/scripts/TaishanPi-manifests/install | bash -s -- -b linux/tspi-3-260402 -m github
```

:::tip
在中国访问 GitHub 不稳定时，把命令末尾的 `-m github` 换成 `-m gitee`，即可使用中国境内的 Gitee 镜像。
:::

脚本会安装相关工具并设置环境变量。询问是否同步源码时输入 `y`。完成后，当前目录下的 `TaishanPi-3-Linux/` 文件夹就是 SDK 源码。

### 方式二：下载 SDK 压缩包 {#method-2-download-the-sdk-archive}

#### 下载压缩包 {#download-the-archive}

从网盘（见[下载](../downloads.md)）下载 Linux SDK。压缩包名中的日期随版本变化，网盘中可能是更新的版本。

如果想直接下载到虚拟机中，可以先用 Samba 在 Windows 中映射虚拟机的共享目录（见[用 Samba 共享文件](./host-setup.md#share-files-with-samba)）。

#### 校验 MD5 {#check-the-md5-sums}

SDK 被分割成多个分卷（aa、ab、ac...），下载或传输中任何一个分卷损坏都会导致解压失败。校验：

```bash
md5sum -c Check_SDK_md5sum_*.md5
```

所有文件都显示 `OK` 才说明完整。校验失败的分卷需要重新下载。

#### 解压 SDK {#extract-the-sdk}

所有分卷都为 `OK` 后解压：

```bash
cat $(ls -1 TaishanPi_3_rk3576_*_sdk_*.tar.gz?? | sort) | pigz -d | tar -xvpf -
```

解压后会出现 `TaishanPi-3-Linux/` 文件夹。

#### 同步 SDK 源码 {#sync-the-sdk-sources}

进入该文件夹：

```bash
cd TaishanPi-3-Linux/
```

所有源码都记录在 `.repo` 文件夹中，各个 git 项目由 `repo` 管理。`tspi-sdk-init.sh` 脚本用来配置主机环境并同步出源码，它会安装编译 SDK 所需的工具和依赖，运行不出错即可直接开始编译：

```bash
sudo ./tspi-sdk-init.sh
```

询问是否同步时按 `y`。同步完成后，源码位于 `TaishanPi-3-Linux/` 中。

## 编译镜像 {#build-the-image}

:::info 主机要求
编译 `Ubuntu24` 的最低主机配置：

- `16核的CPU`
- `32GB的内存`
- `120GB+的存储空间`

LCKFB 没有试过更低的配置，低于此配置可能出现各种莫名其妙的错误。

- 主机系统：`Ubuntu22.04`
:::

:::info SDK 说明
- Linux 内核版本：`6.1.99`
- 设备树：`tspi-3m-rk3576`
- 内核配置文件：`rockchip_linux_defconfig`
:::

**0. 进入 SDK 根目录：**

```text
lipeng@host:~/workspace/linux-build/TaishanPi-3-Linux$ ls
Copyright_Statement.md  app       buildroot  device  envsetup.sh  hal     kernel-6.1  rkbin       rtos   tspi-sdk-init.sh  yocto
Makefile                build.sh  debian     docs    external     kernel  prebuilts   rkflash.sh  tools  u-boot
```

**1. 选择配置文件：**

```bash
./build.sh lunch
```

菜单中有 5 个配置可选，输入对应的数字即可。其中 Ubuntu 24 的配置有两个：

- `tspi_3m_rk3576_ubuntu_noble_gnome_defconfig`：使用 `GNOME` 桌面环境，界面更美观、功能更丰富，但占用系统资源也更多。
- `tspi_3m_rk3576_ubuntu_noble_xubuntu_defconfig`：使用 `Xubuntu` 桌面环境，界面相对简洁、功能相对较少，但占用系统资源也更少。

Ubuntu 24 默认为 `5. tspi_3m_rk3576_ubuntu_noble_xubuntu_defconfig`。第一次编译可以输入 `5` 后回车，用默认的 Ubuntu 24 桌面配置测试。

```text
$ ./build.sh lunch
...
Pick a defconfig:

1. rockchip_defconfig
2. tspi_3m_rk3576_buildroot_defconfig
3. tspi_3m_rk3576_debian_bookworm_desktop_defconfig
4. tspi_3m_rk3576_ubuntu_noble_gnome_defconfig
5. tspi_3m_rk3576_ubuntu_noble_xubuntu_defconfig
Which would you like? [1]: 5
```

此命令读取 `TaishanPi-3-Linux/device/rockchip/.chips/rk3576/` 下的所有配置文件，并把所选配置写入 `/TaishanPi-3-Linux/output/.config`，供后续编译使用。

**2. 一键编译：**

```bash
./build.sh all
```

此命令按 `output/.config` 中的配置执行编译，自动生成完整镜像 `update.img`。`./build.sh help` 可以查看其他命令参数。

**3. 编译成功：**

生成的 `update.img` 位于 `rockdev/` 目录下，按[成品镜像烧录](../getting-started/install-system.md#full-image)中的方法烧录即可。

## 编译内核 {#build-the-kernel}

整体编译 SDK 耗时很长。如果只修改了内核文件，可以单独编译内核生成 `boot.img`，再按[分散镜像烧录](../getting-started/install-system.md#partition-images)中的方法单独烧录。

**0. 进入 `TaishanPi-3-Linux/` SDK 根目录：**

```bash
cd TaishanPi-3-Linux/
```

**1. 选择 Ubuntu 24 配置文件：**

```bash
./build.sh lunch
```

选择之前整体编译时用的配置即可（见[编译镜像](#build-the-image)）。

**2. 编译内核：**

```bash
./build.sh kernel
```

**3. 编译成功：**

新的 `boot.img` 位于 `kernel-6.1/` 目录下，按[分散镜像烧录](../getting-started/install-system.md#partition-images)中的方法单独烧录即可。

:::tip
`./build.sh help` 可以查看脚本中定义的其他命令。
:::
