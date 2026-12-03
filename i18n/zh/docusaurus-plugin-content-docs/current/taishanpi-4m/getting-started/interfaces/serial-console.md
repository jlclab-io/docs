---
title: TaishanPi 4M 的串口调试
sidebar_label: 串口调试
description: 以 1500000 波特率连接 JLCLab TaishanPi 4M 的调试串口。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# 串口调试 {#serial-console}

**适用于：** 任何系统 · **来源：** [LCKFB wiki：Buildroot 调试日志](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/serial-debug.html)、[LCKFB wiki：Debian 12 调试日志](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/serial-debug.html)、[LCKFB wiki：Ubuntu 24 调试日志](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/serial-debug.html)、[LCKFB wiki：简介（带丝印的板子照片）](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/)

<InterfaceLocator board="4m" side="front" n={18} label="调试串口" />

JLCLab TaishanPi 4M 的调试串口是正面下边沿的三针接口，位于红外接收头和 LED 之间，接一个三线的 USB 转 TTL 串口模块即可。LCKFB 自己有 CH343P 串口工具（[LCKFB 项目页](https://lckfb.com/project/detail/lckfb-ch343p-usb-to-ttl-type-a?param=baseInfo&collection=e74002cdece14910b270b39aa06807e9)）。

## 线序 {#pin-order}

LCKFB 带标注的板子照片上，接口旁的丝印从左到右是 R、T、G（从正面看，网口朝上）：

| 引脚（从左到右） | 信号 | 接串口模块的 |
|---|---|---|
| R | RX | TX |
| T | TX | RX |
| G | GND | GND |

![调试串口接口和 R、T、G 丝印](/img/taishanpi-4m/serial-connector.webp)

## 参数 {#settings}

| 参数 | 值 |
|---|---|
| 波特率 | 1500000 |

## MobaXterm {#mobaxterm}

LCKFB 在 Windows 上用 [MobaXterm](https://mobaxterm.mobatek.net/download-home-edition.html) Home Edition，[下载中心](../../downloads.md)的 `mobaxterm` 目录里也有安装包：

1. **Session** > **Serial**。
2. 选择串口模块对应的 COM 口。
3. 在速率框里直接输入 `1500000`，下拉列表里没有这个值。
4. 打开会话。
