---
title: TaishanPi 4M 硬件资料
sidebar_label: 硬件资料
description: JLCLab TaishanPi 4M 的接口、尺寸和原理图情况。
---

import {BoardView} from '@site/src/components/BoardCallouts';
import {tspi4mFront, tspi4mRear} from '@site/src/data/callouts';

# TaishanPi 4M 硬件资料 {#taishanpi-4m-hardware}

JLCLab TaishanPi 4M 的硬件细节。

## 正面和背面 {#front-and-rear-views}

<BoardView id="front" src={require('@site/static/img/hardware/taishanpi-4m-front.webp').default} alt="TaishanPi 4M 正面接口编号图" points={tspi4mFront}>

| 编号 | 接口 | 说明 |
|---|---|---|
| 1 | 2 个千兆以太网口（RJ45） | |
| 2 | 2 路 HDMI 输出（TX1、TX0） | |
| 3 | HDMI 输入（RX） | |
| 4 | 2 个 USB 3.0 Type-A | |
| 5 | 2 个 USB 2.0 Type-A | |
| 6 | MIPI DSI 屏幕和触摸接口 0 | |
| 7 | 2 个 MIPI CSI 摄像头接口 | |
| 8 | M.2 E-key 插槽 | 无线网卡 |
| 9 | 风扇接口 | |
| 10 | MIPI DSI 屏幕和触摸接口 1 | |
| 11 | 2 个 MIPI CSI 摄像头接口 | |
| 12 | RTC 电池接口 | |
| 13 | 4 个按键 | 复位、REC、MSK、PWRON |
| 14 | 板载麦克风 | |
| 15 | 3.5 mm 耳机口 | |
| 16 | 2 个喇叭接口 | |
| 17 | 红外接收头 | |
| 18 | 调试串口 | |
| 19 | 2 个 LED | |
| 20 | USB-C OTG 和 DisplayPort（OTG+DP） | |
| 21 | DC 12 V 供电口 | |

</BoardView>

<BoardView id="rear" src={require('@site/static/img/hardware/taishanpi-4m-rear.webp').default} alt="TaishanPi 4M 背面接口编号图" points={tspi4mRear}>

| 编号 | 接口 | 说明 |
|---|---|---|
| 22 | microSD 卡座 | |
| 23 | eDP 屏幕接口 | |
| 24 | M.2 插槽 | |
| 25 | Mini PCIe 插槽 | |
| 26 | 2 路 CAN 接口 | |
| 27 | 2 路 ADC 接口 | |
| 28 | SIM 卡座 | |
| 29 | 喇叭焊盘，2.54 mm | |

</BoardView>

## 尺寸 {#dimensions}

120.0 x 85.0 mm。TODO(source needed)：安装孔位置和板厚。

## 扩展接口 {#expansion-connectors}

LCKFB 的规格表里这块板没有 40-pin 排针。LCKFB wiki 上有一页 4M 的扩展 IO（I2C-IO）说明，目前标注"待更新"。

| 接口 | 类型 | 说明 |
|---|---|---|
| CAN x2 | GH1.25，5-pin | |
| ADC x2 | GH1.25，3-pin | 最高输入 1.8 V |

TODO(source needed)：CAN 和 ADC 接口的线序。

## 原理图和 PCB {#schematic-and-pcb}

TODO(source needed)：LCKFB 4M 开源硬件页面上有原理图和 PCB 一项，但链接是空的。

这块板的资料下载中心是百度网盘分享：
[pan.baidu.com](https://pan.baidu.com/s/1rN2OXfdXVl_FwvmPJ2Dfaw?pwd=LJPI)（提取码 `LJPI`）。

## 串口调试 {#serial-console}

TODO(source needed)：调试串口的波特率和线序。

## 启动模式与救砖 {#boot-modes-and-recovery}

板上有 REC 和 MSK 按键，用于进入 Rockchip 的 Loader 和 MaskROM 模式。

TODO(source needed)：按键操作顺序以及使用哪个 USB 口。
