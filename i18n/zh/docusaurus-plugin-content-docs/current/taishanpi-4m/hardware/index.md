---
title: TaishanPi 4M 硬件资料
sidebar_label: 硬件信息
description: JLCLab TaishanPi 4M 的接口、尺寸和原理图情况。
---

import {BoardView} from '@site/src/components/BoardCallouts';
import {tspi4mFront, tspi4mRear} from '@site/src/data/callouts';

# TaishanPi 4M 硬件资料 {#taishanpi-4m-hardware}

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
| 24 | M.2 M-KEY 插槽 | PCIe 3.0 x4，2280 固态硬盘或算力卡 |
| 25 | Mini PCIe 插槽 | |
| 26 | 2 路 CAN 接口 | |
| 27 | 2 路 ADC 接口 | |
| 28 | SIM 卡座 | |
| 29 | 喇叭焊盘，2.54 mm | |

</BoardView>

## 尺寸 {#dimensions}

120.0 x 85.0 mm。

## 扩展接口 {#expansion-connectors}

原厂规格表里这块板没有 40-pin 排针。LCKFB wiki 上有一页 4M 的扩展 IO（I2C-IO）说明，目前标注"待更新"。

| 接口 | 类型 | 说明 |
|---|---|---|
| CAN x2 | GH1.25，5-pin | |
| ADC x2 | GH1.25，3-pin | 最高输入 1.8 V |

CAN1_RX 和音频输出控制脚复用。使用 CAN 需要修改设备树，并把音频接口附近的 AUTO/MAN 跳线帽接到 AUTO（[CAN 与音频](../low-level-dev/device-tree-options.md#can-and-audio)）。

## 原理图和 PCB {#schematic-and-pcb}

LCKFB 在立创开源硬件平台公开了原理图和 PCB：
[oshwhub.com/li-chuang-kai-fa-ban/project_milnigbx](https://oshwhub.com/li-chuang-kai-fa-ban/project_milnigbx)。

## 串口调试 {#serial-console}

调试串口是正面下边沿的三针接口（第 18 项），波特率 1500000。丝印从左到右是 R、T、G（RX、TX、GND）（[串口调试](../getting-started/interfaces/serial-console.md)）。

## 启动模式与救砖 {#boot-modes-and-recovery}

板上有 REC 和 MSK 按键，用于进入 Rockchip 的 Loader 和 MaskROM 模式。进入 Loader 模式：把标有 OTG 的 USB-C 口接到电脑，按住 REC，按一下 RST，约两秒后松开 REC。REC 按得更久会进入 MaskROM 模式（[Loader 和 MaskROM 模式](../getting-started/maskrom.md)）。

RK3588 先从 eMMC 启动，再尝试 microSD 卡（[从 microSD 启动](../getting-started/boot-from-microsd.md)）。

MSK 键用来直接进入 MaskROM 模式。Loader 模式用不了的时候用它，例如 eMMC 上是 UEFI 固件或 Armbian（[步骤](../getting-started/maskrom.md#maskrom-mode)）。

## 0+0 版本的内存和 eMMC {#memory-and-emmc-on-the-00-variant}

0+0 版本不贴 LPDDR 和 eMMC 芯片，由买家自己焊接。TaishanPi 4M 用 315ball 封装的 LPDDR5 芯片和 eMMC 5.1 芯片。LCKFB 建议选用 Rockchip 原厂支持的型号，依据是 Rockchip 的 DDR 和 eMMC 适配表（`Rockchip_DDR_Approved_Vendor_List_ver*.pdf` 和 `Rockchip_EMMC_Approved_Vendor_List_Ver*.pdf`）。适配表可以向渠道商索要，也可以从[下载中心](../downloads.md)瑞芯微原厂资料里的 `AVL` 目录获取。

在适配表的 RK3588 那一列里查找：

- LPDDR：类型 LPDDR5，所需容量（单位是 Gbit，除以 8 就是 GB：64 Gbit 即 8 GB），315 ball，且标识可用。
- eMMC：Version 为 5.1，所需容量（`Byte Size`），且标识可用。

| 标识 | 含义 | 可用 |
|---|---|---|
| `√` | 原厂充分测试，并已大批量出货的成熟型号 | 是 |
| `T/A` | 已测试，未发现问题，但未经大批量出货验证 | 是 |
| `S/A` | LPDDR 表：已测试并有小批量出货案例。eMMC 表：已通过可靠性测试，还需做平台兼容性测试，不建议直接大规模量产 | 是 |
| `D/A` | 仅 eMMC 表：只有数据手册，还没有样品测试结果，使用前须先拿样品验证 | 是 |
| `N/A` | 不适用 | 否 |
| 空白 | 未评估 | 否 |

来源：LCKFB wiki
[LPDDR 与 eMMC 说明](https://wiki.lckfb.com/zh-hans/tspi-series/lpddr-emmc-explain.html)、
[LPDDR 选型指南](https://wiki.lckfb.com/zh-hans/tspi-series/lpddr-selection.html)、
[eMMC 选型指南](https://wiki.lckfb.com/zh-hans/tspi-series/emmc-selection.html)。
