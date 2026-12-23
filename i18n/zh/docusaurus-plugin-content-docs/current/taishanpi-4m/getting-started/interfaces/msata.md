---
title: TaishanPi 4M 的 mSATA 固态硬盘
sidebar_label: mSATA 固态硬盘
description: 在原厂镜像上使用 JLCLab TaishanPi 4M MINI PCIe 插槽里的 mSATA 固态硬盘。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# mSATA 固态硬盘 {#msata-ssd}

**适用于：** 原厂 Android 14、Buildroot、Debian 12 和 Ubuntu 24 镜像；Armbian 见[实测结果](../../armbian/index.md#tested-on-hardware) · **来源：** [LCKFB wiki：Android 14 PCIe 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/pcie.html)、[LCKFB wiki：Buildroot PCIe 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/pcie.html)、[LCKFB wiki：Debian 12 PCIe 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/pcie.html)、[LCKFB wiki：Ubuntu 24 PCIe 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/pcie.html)

<InterfaceLocator board="4m" side="rear" n={25} label="MINI PCIe" />

JLCLab TaishanPi 4M 的 MINI PCIe 插槽和 mSATA 物理兼容，可以插 mSATA 固态硬盘。

![插在 MINI PCIe 插槽里的 mSATA 固态硬盘](/img/taishanpi-4m/msata.webp)

烧录名字里带 `mSATA` 的镜像。插槽和 4G 模块共用，见[设备树选项](../../low-level-dev/device-tree-options.md#mini-pcie-4g-or-msata)。

## Android 14 {#android-14}

在 **设置** 的存储里能看到硬盘。

## Buildroot {#buildroot}

```bash
ls /dev/sd*
mkdir /mnt/msata
mount /dev/sda2 /mnt/msata
df -h
```

拔出硬盘前先卸载：

```bash
umount /mnt/msata
```

## Debian 和 Ubuntu {#debian-and-ubuntu}

在桌面上点击对应的磁盘即可挂载。用户 `lckfb` 的授权密码是 `lckfb`。在 Ubuntu 上，LCKFB 也用命令挂载。要挂载实际的数据分区，例如 `/dev/sda2`，而不是整个设备 `/dev/sda`：

```bash
lsblk
mkdir -p /media/<user>/mSATA
mount /dev/sda2 /media/<user>/mSATA
```
