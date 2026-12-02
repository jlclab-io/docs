---
title: TaishanPi 4M 硬件资料
sidebar_label: 硬件资料
description: JLCLab TaishanPi 4M 的接口、尺寸和原理图情况。
---

# TaishanPi 4M 硬件资料 {#taishanpi-4m-hardware}

JLCLab TaishanPi 4M 的硬件细节。

## 接口位置 {#interface-locations}

TODO(source needed)：带英文标注的接口位置图。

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
