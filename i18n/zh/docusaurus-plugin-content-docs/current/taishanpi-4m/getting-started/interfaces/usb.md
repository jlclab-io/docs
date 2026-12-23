---
title: TaishanPi 4M 的 USB
sidebar_label: USB
description: 原厂镜像上 JLCLab TaishanPi 4M 的 USB Host 接口。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# USB {#usb}

**适用于：** 原厂 Android 14、Buildroot、Debian 12 和 Ubuntu 24 镜像；Armbian 见[实测结果](../../armbian/index.md#tested-on-hardware) · **来源：** [LCKFB wiki：Android 14 USB 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/usb.html)、[LCKFB wiki：Buildroot USB 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/usb.html)、[LCKFB wiki：Debian 12 USB 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/usb.html)、[LCKFB wiki：Ubuntu 24 USB 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/usb.html)

<InterfaceLocator board="4m" side="front" n={[4, 5]} label="USB" />

JLCLab TaishanPi 4M 有四个 USB Host 口：两个 USB 3.0（蓝色）和两个 USB 2.0，可以接鼠标、键盘、U 盘等设备。

![TaishanPi 4M 正面，标出 USB 3.0 和 USB 2.0 接口](/img/taishanpi-4m/usb.webp)

## U 盘 {#usb-drives}

Buildroot、Debian 和 Ubuntu 会自动挂载 U 盘，用下面的命令查看：

```bash
df -h
```

| 系统 | LCKFB 示例中的挂载点 |
|---|---|
| Buildroot | `/mnt/udisk` |
| Debian | `/media/sda1` |
| Ubuntu | `/media/<user>/` 加卷标 ID |

查看每个 USB 设备识别出的速率：

```bash
for dev in /sys/bus/usb/devices/*;do
  if [ -f $dev/speed ] && [ -f $dev/product ];then
    echo -n "$dev  speed="
    cat $dev/speed
    echo "  Product: $(cat $dev/product)"
  fi
done
```
