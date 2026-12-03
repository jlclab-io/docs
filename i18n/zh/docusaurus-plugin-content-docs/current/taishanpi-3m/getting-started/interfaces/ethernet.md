---
title: 以太网
sidebar_label: 以太网
description: 在 LCKFB 厂商镜像下将 TaishanPi 3M 接入有线网络。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# 以太网

**适用于：** LCKFB Debian 12、Ubuntu 24、Buildroot、Android 14 镜像；Armbian 见其[实测结果](../../armbian/index.md#what-works) · **来源：**[LCKFB wiki：Android14 网口上网](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/ethernet-internet.html)、[LCKFB wiki：Ubuntu24 网口上网](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/ethernet-internet.html)、[LCKFB wiki：Debian12 网口上网](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/ethernet-internet.html)、[LCKFB wiki：Buildroot 网口上网](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/ethernet-internet.html)

<InterfaceLocator board="3m" side="front" n={2} label="以太网" />

JLCLab TaishanPi 3M 有一个 RJ45 以太网口。厂商镜像会自动获取 IP 地址。

## 选择镜像 {#choose-an-image}

基本上所有厂商镜像默认都支持以太网，任选一个即可。在网盘（见[下载](../../downloads.md)）的 `系统镜像/` 目录下对应系统的文件夹中下载。wiki 使用的镜像如下：

| 系统 | 目录 | 镜像 |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img` |

按照[成品镜像烧录](../install-system.md#full-image)烧录镜像。

## 连接网线 {#connect-the-cable}

用网线把路由器的 LAN 口连到 TaishanPi 3M 的以太网口。稍等片刻，系统会自动获取 IP 地址并连上互联网。

## Android 14 {#android-14}

Android 会自动联网。可以 ping 一个外网地址测试连接，例如通过 [ADB](./adb.md)。

## Ubuntu 24 和 Debian 12 {#ubuntu-24-and-debian-12}

查看以太网接口的地址：

```bash
ifconfig
```

ping 外网测试：

```bash
sudo ping www.baidu.com
```

## Buildroot {#buildroot}

Buildroot 以 root 身份登录，不需要 `sudo`：

```bash
ifconfig
ping www.baidu.com
```
