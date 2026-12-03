---
title: 调试串口
sidebar_label: 调试串口
description: 将 USB 转 TTL 模块接到 TaishanPi 3M 的调试串口，并用 MobaXterm 打开串口终端。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# 调试串口

**适用于：** 任意系统 · **来源：**[LCKFB wiki：Android14 系统串口调试](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/serial-debug.html)、[LCKFB wiki：Ubuntu24 系统串口调试](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/serial-debug.html)、[LCKFB wiki：Debian12 系统串口调试](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/serial-debug.html)、[LCKFB wiki：Buildroot 系统串口调试](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/serial-debug.html)

<InterfaceLocator board="3m" side="front" n={15} label="调试串口" />

JLCLab TaishanPi 3M 的调试串口位于开发板侧边，是三个排针（[硬件资料](../../hardware/index.md#front-and-rear-views)中的编号 15），丝印为 `G`、`R`、`T`。波特率为 1500000，另见[串口调试](../../hardware/index.md#serial-console)。

## 接线 {#wire-the-adapter}

用 USB 转 TTL 模块连接调试串口：

| 模块 | 开发板 |
|---|---|
| `GND` | `G` |
| `TXD` | `R` |
| `RXD` | `T` |

![USB 转 TTL 模块与 TaishanPi 3M 调试串口 G、R、T 引脚的接线](/img/taishanpi-3m/interfaces/debug-uart-wiring.webp)

LCKFB 使用自家的 CH343P 模块：[立创开发板 CH343P USB 转 TTL](https://lckfb.com/project/detail/lckfb-ch343p-usb-to-ttl-type-a?param=baseInfo&collection=e74002cdece14910b270b39aa06807e9)。

## 用 MobaXterm 打开串口 {#open-the-console-with-mobaxterm}

1. 从 [MobaXterm 官网](https://mobaxterm.mobatek.net/download-home-edition.html)下载 `Home Edition` 安装包并按提示安装。
2. 打开 MobaXterm，点击左上角的 `Session`，选择 `Serial` 选项卡。
3. 选择串口模块的 COM 口（例如 `COM29`）。
4. 在波特率输入框中直接输入 `1500000`。下拉列表里没有 1500000，所以不要从下拉列表中选择。
5. 打开 `Advanced Serial settings`，设置数据位 8、停止位 1、无校验、无流控。
6. 点击 `OK` 打开串口。

## Android 14 {#android-14}

在 Android 系统中，串口只作为实时日志输出通道，方便在没有 ADB 时查看系统日志。串口输出繁多，不易过滤和管理。调试和查看日志请使用 [ADB](./adb.md)。

## Debian 12 和 Ubuntu 24 {#debian-12-and-ubuntu-24}

打开串口后登录。第一次烧录镜像后开发板会自动重启一次，请耐心等待。

:::tip 用户名与密码
用户名：`lckfb`

密码：`lckfb`
:::

## Buildroot {#buildroot}

打开串口，终端直接进入 root shell：

```text
root@rk3576-buildroot:/# ls
bin               etc      linuxrc     oem   root  sys     userdata
busybox.fragment  info     lost+found  opt   run   system  usr
data              lib      media       proc  sbin  tmp     var
dev               lib64    mnt         rockchip-test  sdcard  udisk  vendor
root@rk3576-buildroot:/# pwd
/
```

