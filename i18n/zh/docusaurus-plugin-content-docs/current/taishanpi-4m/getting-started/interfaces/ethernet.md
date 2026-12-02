---
title: TaishanPi 4M 的以太网
sidebar_label: 以太网
description: LCKFB 镜像上 JLCLab TaishanPi 4M 的两个千兆网口。
---

# 以太网 {#ethernet}

**适用于：** LCKFB 厂商镜像（Android 14、Buildroot、Debian 12、Ubuntu）。Armbian 上没有公开的测试结果。
**来源：** LCKFB wiki 网口页面：[Android 14](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/ethernet.html)、[Buildroot](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/ethernet.html)、[Debian](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/ethernet.html)、[Ubuntu](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/ethernet.html)。

JLCLab TaishanPi 4M 上边沿有两个千兆网口。两个网口不能连接到同一个 IP 地址。

用网线把网口接到路由器的 LAN 口，系统会通过 DHCP 自动获取地址。如果接的是交换机，要确认这个网络里有设备分配 IP 地址。

在 Buildroot、Debian 和 Ubuntu 上查看地址并测试联网：

```bash
ifconfig
ping www.baidu.com
```
