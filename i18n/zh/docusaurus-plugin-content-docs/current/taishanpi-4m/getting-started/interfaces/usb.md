---
title: TaishanPi 4M 的 USB
sidebar_label: USB
description: LCKFB 镜像上 JLCLab TaishanPi 4M 的 USB Host 接口。
---

# USB {#usb}

**适用于：** LCKFB 厂商镜像（Android 14、Buildroot、Debian 12、Ubuntu）。Armbian 上没有公开的测试结果。
**来源：** LCKFB wiki USB 页面：[Android 14](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/usb.html)、[Buildroot](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/usb.html)、[Debian](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/usb.html)、[Ubuntu](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/usb.html)。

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
| Ubuntu | `/media/lckfb/` 加卷标 ID |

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
