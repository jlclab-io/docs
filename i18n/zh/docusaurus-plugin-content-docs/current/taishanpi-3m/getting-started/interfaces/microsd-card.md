---
title: TF 卡作为存储
sidebar_label: TF 卡
description: 在 LCKFB 厂商镜像下把 microSD（TF）卡用作 TaishanPi 3M 的扩展存储。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# TF 卡作为存储

**适用于：** LCKFB Debian 12、Ubuntu 24、Buildroot、Android 14 镜像；Armbian 见其[实测结果](../../armbian/index.md#what-works) · **来源：**[LCKFB wiki：Android14 TF 卡使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/tf-card.html)、[LCKFB wiki：Ubuntu24 TF 卡使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/tf-card.html)、[LCKFB wiki：Debian12 TF 卡使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/tf-card.html)、[LCKFB wiki：Buildroot TF 卡使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/tf-card.html)

<InterfaceLocator board="3m" side="rear" n={21} label="microSD 与 SIM 卡座" />

本页介绍系统从 JLCLab TaishanPi 3M 的 eMMC 运行时，把 microSD（TF）卡用作扩展存储。从 TF 卡启动系统见“安装系统”中的 [microSD 卡](../install-system.md#microsd-card)。

## 选择镜像 {#choose-an-image}

基本上所有厂商镜像默认都支持 TF 卡，任选一个即可。在网盘（见[下载](../../downloads.md)）的 `系统镜像/` 目录下对应系统的文件夹中下载。wiki 使用的镜像如下：

| 系统 | 目录 | 镜像 |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img` |

按照[成品镜像烧录](../install-system.md#full-image)烧录镜像。

## 插入 TF 卡 {#insert-the-card}

![microSD 卡插入背面卡座的上层](/img/taishanpi-3m/interfaces/microsd-insert.webp)

卡座位于板子背面，TF 卡和 SIM 卡共用：TF 卡在上层，SIM 卡在下层。

## Android 14 和 Debian 12 {#android-14-and-debian-12}

系统启动后即可识别 TF 卡并正常使用。

## Ubuntu 24 {#ubuntu-24}

用户 `lckfb` 的密码是 `lckfb`。有两种方式使用 TF 卡。

**在桌面上：** 桌面会出现新增的 SD 卡图标，双击后输入密码 `lckfb` 授权挂载。默认挂载地址是 `/media/lckfb/<设备名字>`，也可以在文件管理器中进入该目录。

**在终端中：** 按容量找到 TF 卡：

```bash
lsblk
```

创建挂载目录并挂载，把 `<card-device>` 换成 `lsblk` 中 TF 卡的设备名：

```bash
sudo mkdir -p /media/lckfb/TFCard
sudo mount /dev/<card-device> /media/lckfb/TFCard
```

## Buildroot {#buildroot}

系统启动后 TF 卡挂载在 `/mnt/sdcard`：

```text
root@rk3576-buildroot:/# df -h
Filesystem      Size  Used Avail Use% Mounted on
/dev/root        57G  782M   53G   2% /
...
/dev/mmcblk1p1  3.8G  864K  3.8G   1% /mnt/sdcard
```

查看其中的文件：

```bash
ls /mnt/sdcard/
```
