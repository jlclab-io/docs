---
title: TaishanPi 1M 调试串口
sidebar_label: 调试串口
description: 给 JLCLab TaishanPi 1M 的调试串口接 USB 转串口模块，用 1500000 波特率打开串口终端。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# 调试串口 {#debug-uart}

**适用于：** 任何系统 · **来源：** [LCKFB wiki：调试工具使用教程](https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/debug-tools-use.html)

<InterfaceLocator board="1m" side="front" n={7} label="调试串口" />

## 接口和线材 {#connector-and-cable}

JLCLab TaishanPi 1M 有一个标着 DEBUG 的调试接口，是 GH1.25 4P 端子。wiki 给出的 4 个引脚是
GND、TX、RX 和 VCC。

这个接口的 VCC 直接连到板子的 5 V，所以不要接。只把 TX、RX 和 GND 接到 USB 转串口模块。

比较方便的做法是买 GH1.25 4P 单头端子线，另一端的线头压上杜邦端子接模块。

![USB 转 TTL 模块接到调试接口（TX、RX、GND）](/img/taishanpi-1m/interfaces/debug-uart-wiring.webp)

:::warning 波特率
串口参数为 **1500000 波特率**、8N1。先确认 USB 转串口模块支持 1500000 或更高的波特率，很多模块不支持。
:::

## 串口终端 {#serial-terminal}

LCKFB 介绍了两款终端软件。

### Electerm {#electerm}

[electerm](https://github.com/electerm/electerm) 是开源的 SSH 和串口终端。从它的
[发布页](https://github.com/electerm/electerm/releases)下载（Windows 用 `win-x64-installer.exe`），
或从 [electerm.html5beta.com](https://electerm.html5beta.com/) 下载。

1. 新建连接，类型选串口。
2. 选择模块对应的 COM 口。
3. 波特率设为 1500000。波特率不对会乱码或没有输出。
4. 连接后即可看到板子的日志。

### MobaXterm {#mobaxterm}

从 [mobaxterm.mobatek.net](https://mobaxterm.mobatek.net/download.html) 下载。

1. 以管理员身份打开 MobaXterm。
2. 新建会话，选 Serial。
3. 选择模块的 COM 口。
4. 在波特率框里直接输入 1500000。下拉列表里没有这个值，要手动输入。
5. 点 OK。会打开一个空白窗口，按回车就出现提示符。

## SSH {#ssh}

板子联网后可以改用 SSH 登录；Armbian 见 [SSH](/system-usage/ssh)。
