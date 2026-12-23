---
title: TaishanPi 4M 的 NVMe 固态硬盘和算力卡
sidebar_label: NVMe 与 M.2 M-KEY
description: 在原厂镜像上使用 JLCLab TaishanPi 4M M.2 M-KEY 插槽里的 NVMe 固态硬盘或算力卡。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# NVMe 与 M.2 M-KEY {#nvme-and-m2-m-key}

**适用于：** 原厂 Android 14、Buildroot、Debian 12 和 Ubuntu 24 镜像；Armbian 见[实测结果](../../armbian/index.md#tested-on-hardware) · **来源：** [LCKFB wiki：Android 14 PCIe 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/pcie.html)、[LCKFB wiki：Buildroot PCIe 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/pcie.html)、[LCKFB wiki：Debian 12 PCIe 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/pcie.html)、[LCKFB wiki：Ubuntu 24 PCIe 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/pcie.html)

<InterfaceLocator board="4m" side="rear" n={24} label="M.2 M-KEY" />

JLCLab TaishanPi 4M 的 M.2 M-KEY 插槽是 PCIe 3.0，可以插 2280 规格的 NVMe 固态硬盘或算力卡。

![插在 M-KEY 插槽里的 M.2 2280 NVMe 固态硬盘](/img/taishanpi-4m/nvme.webp)

## Android 14 {#android-14}

在 **设置** 的存储里能看到硬盘，通常会被识别成 U 盘。

## Buildroot {#buildroot}

找到磁盘，建一个挂载目录，再把分区挂载上去：

```bash
df -h
fdisk -l
mkdir -p /mnt/disk256
```

## Debian 和 Ubuntu {#debian-and-ubuntu}

在桌面上点击对应的磁盘即可挂载。用户 `lckfb` 的授权密码是 `lckfb`。在 Ubuntu 上，LCKFB 也用命令挂载：

```bash
lsblk
mkdir -p /media/nvme0
mount /dev/nvme0n1p1 /media/nvme0
df -h
```

## 算力卡 {#accelerator-cards}

算力卡插在同一个插槽里。需要先手动加载驱动才能查看信息。
