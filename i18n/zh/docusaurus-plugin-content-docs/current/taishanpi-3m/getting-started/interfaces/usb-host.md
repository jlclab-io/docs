---
title: USB HOST 接口
sidebar_label: USB HOST
description: 在 LCKFB 厂商镜像下通过 TaishanPi 3M 的 USB-A 接口连接鼠标、键盘和 U 盘。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# USB HOST 接口

**适用于：** LCKFB Debian 12、Ubuntu 24、Buildroot、Android 14 镜像；Armbian 见其[实测结果](../../armbian/index.md#what-works) · **来源：**[LCKFB wiki：Android14 USB-HOST 使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/usb-host.html)、[LCKFB wiki：Ubuntu24 USB-HOST 使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/usb-host.html)、[LCKFB wiki：Debian12 USB-HOST 使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/usb-host.html)、[LCKFB wiki：Buildroot USB-HOST 使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/usb-host.html)

<InterfaceLocator board="3m" side="front" n={[3, 4]} label="USB-A" />

JLCLab TaishanPi 3M 有四个 USB-A HOST 接口：三个 USB 2.0，一个 USB 3.0（蓝色的是 3.0），用于连接鼠标、键盘、U 盘等外设。

## 选择镜像 {#choose-an-image}

基本上所有厂商镜像默认都支持 USB 扩展功能，任选一个即可。在网盘（见[下载](../../downloads.md)）的 `系统镜像/` 目录下对应系统的文件夹中下载。wiki 使用的镜像如下：

| 系统 | 目录 | 镜像 |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img` |

按照[成品镜像烧录](../install-system.md#full-image)烧录镜像。

## Android 14、Ubuntu 24 和 Debian 12 {#android-14-ubuntu-24-and-debian-12}

插入设备即可，系统会自动识别：鼠标插上就能用，U 盘会显示为存储设备。

## Buildroot {#buildroot}

插入 U 盘，查看系统是否识别并自动挂载：

```bash
df -h
```

U 盘挂载在 `/mnt/udisk`：

```text
root@rk3576-buildroot:/# df -h
Filesystem      Size  Used Avail Use% Mounted on
/dev/root        57G  781M   53G   2% /
...
/dev/sda1        30G   61M   30G   1% /mnt/udisk
```

查看其中的文件：

```bash
ls /mnt/udisk
```
