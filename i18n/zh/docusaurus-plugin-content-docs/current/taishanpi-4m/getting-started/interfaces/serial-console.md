---
title: TaishanPi 4M 的串口调试
sidebar_label: 串口调试
description: 以 1500000 波特率连接 JLCLab TaishanPi 4M 的调试串口。
---

# 串口调试 {#serial-console}

**适用于：** LCKFB 厂商镜像（Buildroot、Debian 12、Ubuntu）。Armbian 上没有公开的测试结果。
**来源：** LCKFB wiki debug 日志页面：[Buildroot](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/serial-debug.html)、[Debian](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/serial-debug.html)、[Ubuntu](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/serial-debug.html)。

JLCLab TaishanPi 4M 的调试串口是板子侧边的三针排针，接一个 USB 转 TTL 串口模块即可。LCKFB 自己有 CH343P 串口工具（[LCKFB 项目页](https://lckfb.com/project/detail/lckfb-ch343p-usb-to-ttl-type-a?param=baseInfo&collection=e74002cdece14910b270b39aa06807e9)）。

TODO(source needed)：三针排针的线序。wiki 只在图片里给出。

## 参数 {#settings}

| 参数 | 值 |
|---|---|
| 波特率 | 1500000 |

## MobaXterm {#mobaxterm}

LCKFB 在 Windows 上用 [MobaXterm](https://mobaxterm.mobatek.net/download-home-edition.html) Home Edition：

1. **Session** > **Serial**。
2. 选择串口模块对应的 COM 口。
3. 在速率框里直接输入 `1500000`，下拉列表里没有这个值。
4. 打开会话。
