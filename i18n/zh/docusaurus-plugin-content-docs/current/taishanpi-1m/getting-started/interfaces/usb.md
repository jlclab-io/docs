---
title: TaishanPi 1M USB
sidebar_label: USB
description: 在原厂 Buildroot 和 Android 镜像上使用 JLCLab TaishanPi 1M 的 USB 2.0 HOST 口和 USB-C 口。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# USB {#usb}

**适用于：** 原厂 Buildroot 和 Android 镜像；Armbian 见[实测结果](../../armbian/index.md#test-status) · **来源：** [LCKFB wiki：Buildroot系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html)，[LCKFB wiki：Android系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="front" n={[3, 8]} label="USB" />

JLCLab TaishanPi 1M 有一个 USB 2.0 HOST 口，可接 USB HUB、鼠标、键盘、U 盘等设备。USB-C 口负责供电和 USB 设备数据（烧录、[ADB](../../app-development/adb.md)、[USB 共享网络](../../app-development/usb-rndis-network.md)）。

## Buildroot {#buildroot}

用 USB 鼠标测试。系统识别到一个新的输入设备；wiki 中的例子是 PixArt 的 "USB Optical Mouse"（idVendor `093a`，idProduct `2510`），节点为 `/dev/input/event2`。节点号随系统和硬件变化，可在插入前后各运行一次 `ls /dev/input/` 对比：

```
root@RK356X:/# ls /dev/input/
by-path  event0  event1  event3
root@RK356X:/# ls /dev/input/
by-id  by-path  event0  event1  event2  event3
```

移动鼠标或按键时读取原始事件。数据是二进制，所以显示为乱码：

```
root@RK356X:/# cat /dev/input/event2
```

## Android {#android}

wiki 展示了 Android 下 USB 鼠标、U 盘和 USB 摄像头的使用。
