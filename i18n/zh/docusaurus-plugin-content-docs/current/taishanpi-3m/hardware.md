---
title: TaishanPi 3M 硬件资料
sidebar_label: 硬件资料
description: JLCLab TaishanPi 3M 的接口位置、40-pin 引脚定义、尺寸、原理图和启动模式。
---

import {BoardView} from '@site/src/components/BoardCallouts';
import {tspi3mFront, tspi3mRear} from '@site/src/data/callouts';

# TaishanPi 3M 硬件资料 {#taishanpi-3m-hardware}

JLCLab TaishanPi 3M 的硬件细节。

## 正面和背面 {#front-and-rear-views}

<BoardView id="front" src={require('@site/static/img/hardware/taishanpi-3m-front.webp').default} alt="TaishanPi 3M 正面接口编号图" points={tspi3mFront}>

| 编号 | 接口 | 说明 |
|---|---|---|
| 1 | 40-pin 排针 | [引脚定义](#40-pin-header) |
| 2 | 千兆以太网口（RJ45） | |
| 3 | 2 个 USB 2.0 Type-A | |
| 4 | USB 2.0 Type-A 和 USB 3.0 Type-A | 叠层下方为 USB 3.0 |
| 5 | Wi-Fi 和蓝牙天线座 | |
| 6 | Wi-Fi 和蓝牙模块（AP6256） | |
| 7 | RESET 复位键 | |
| 8 | 板载麦克风 | |
| 9 | REC 键 | 用于 Loader 和 MaskROM 模式 |
| 10 | 3.5 mm 耳机和麦克风接口 | |
| 11 | 电源指示灯和状态灯 | |
| 12 | USB-C 供电口（PWR） | 5 V |
| 13 | USB-C OTG 和 DisplayPort（OTG+DP） | 烧录、DisplayPort |
| 14 | HDMI | |
| 15 | 调试串口排针 | [串口调试](#serial-console) |
| 16 | MIPI CSI1 摄像头接口 | |
| 17 | 风扇接口 | 5 V |
| 18 | RTC 电池接口 | |

</BoardView>

<BoardView id="rear" src={require('@site/static/img/hardware/taishanpi-3m-rear.webp').default} alt="TaishanPi 3M 背面接口编号图" points={tspi3mRear}>

| 编号 | 接口 | 说明 |
|---|---|---|
| 19 | Mini PCIe 插槽 | 4G 模块、PCIe 无线网卡或 mSATA |
| 20 | MIPI DSI 屏幕接口及 MIPI CSI2、CSI3 摄像头接口 | 沿这条板边排列 |
| 21 | microSD 与 SIM 卡座 | 上层 microSD，下层 SIM |
| 22 | 触摸屏（TP）接口 | |

</BoardView>

两个 MaskROM 焊盘（`MSK`）就在 `RK3576` 丝印正下方。

## 尺寸 {#dimensions}

85.0 x 57.0 mm。TODO(source needed)：安装孔位置和板厚。

## 40-pin 排针 {#40-pin-header}

出自 LCKFB 1.0.0 版板子的引脚定义表。SoC 引脚名采用 Rockchip 的 `GPIOx_yz` 写法；
功能列是 LCKFB 给出的默认用途，括号里是复用选项。

| 功能 | GPIO | 引脚 | 引脚 | GPIO | 功能 |
|---|---|---|---|---|---|
| 3V3_S3 | | 1 | 2 | | 5V0 |
| I2C7_SDA (M1) | GPIO3_A1 | 3 | 4 | | 5V0 |
| I2C7_SCL (M1) | GPIO3_A0 | 5 | 6 | | GND |
| GPIO | GPIO4_A6 | 7 | 8 | GPIO2_D0 | UART4_TX (M0) |
| GND | | 9 | 10 | GPIO2_D1 | UART4_RX (M0) |
| GPIO | GPIO4_A4 | 11 | 12 | GPIO0_B5 | PWM1_CH1 (M0) |
| GPIO | GPIO2_C6 | 13 | 14 | | GND |
| GPIO | GPIO0_C7 | 15 | 16 | GPIO0_C6 | GPIO |
| 3V3_S0 | | 17 | 18 | GPIO3_A3 | GPIO |
| SPI1_MOSI (M1) | GPIO2_C2 | 19 | 20 | | GND |
| SPI1_MISO (M1) | GPIO2_C3 | 21 | 22 | GPIO2_D6 | GPIO |
| SPI1_CLK (M1) | GPIO2_C5 | 23 | 24 | GPIO2_C4 | SPI1_CSN0 (M1) |
| GND | | 25 | 26 | GPIO2_C1 | SPI1_CSN1 (M1) |
| I2C8_SDA (M2) | GPIO2_B7 | 27 | 28 | GPIO2_B6 | I2C8_SCL (M2) |
| GPIO | GPIO2_C0 | 29 | 30 | | GND |
| GPIO | GPIO2_B0 | 31 | 32 | GPIO2_C7 | PWM0_CH1 (M2) |
| PWM2_CH6 (M0) | GPIO4_A7 | 33 | 34 | | GND |
| PWM1_CH5 (M0) | GPIO0_D2 | 35 | 36 | GPIO2_D7 | GPIO |
| GPIO | GPIO2_A6 | 37 | 38 | GPIO3_A2 | GPIO |
| GND | | 39 | 40 | GPIO2_A7 | GPIO |

:::warning 电平
排针信号为 3.3 V，不要把 5 V 信号接到 GPIO 引脚上。
:::

## 原理图和 PCB {#schematic-and-pcb}

LCKFB 在立创开源硬件平台（OSHWHub）上开源了原理图和 PCB：
[project_gzzvrwqn](https://oshwhub.com/li-chuang-kai-fa-ban/project_gzzvrwqn)。

## 串口调试 {#serial-console}

调试串口参数为 1500000 波特率、8N1。请使用 3.3 V 电平的 USB 转串口模块。

TODO(source needed)：调试串口排针的位置和线序。

## 启动模式与救砖 {#boot-modes-and-recovery}

TaishanPi 3M 的 BootROM 先从 eMMC 启动，其次是 USB，从不直接从 microSD 卡启动：
卡上的系统只能由 eMMC 上的引导程序去加载（见[快速上手](./getting-started.md)）。

### 如何进入 MaskROM 模式 {#how-to-enter-maskrom-mode}

<img className="board-photo" style={{maxWidth: '720px', margin: '0 0 1rem'}} src={require('@site/static/img/boards/taishanpi-3m-maskrom-pads.webp').default} alt="TaishanPi 3M 上 RK3576 丝印下方的两个 MSK 焊盘：左为整板，右为局部放大" />

1. 断电。
2. 用 USB-C 线把标有 OTG+DP 的口接到电脑。PWR 口只用来供电。
3. 短接 `RK3576` 丝印正下方的两个 `MSK` 焊盘，比如用镊子。
4. 上电，保持短接一两秒后松开。
5. 电脑上应能看到 USB 设备 `2207:350e`。

MaskROM 固化在 SoC 的 ROM 里，无法被覆盖，所以板子总能通过它重新烧录。

其他进入方式：

- 按下面 Loader 模式的步骤操作时 REC 按得太久，也会进入 MaskROM 模式。
- 板子上如果跑的是 [UEFI 固件](./uefi.md)，在开机倒计时里按 F4 也能进入 MaskROM。

### Loader 模式 {#loader-mode}

同样走 OTG+DP 口：板子上电并接好电脑后，按住 REC，按一下 RESET 再松开，等两秒后松开 REC。

板子没有电源键，接上电就开机。
