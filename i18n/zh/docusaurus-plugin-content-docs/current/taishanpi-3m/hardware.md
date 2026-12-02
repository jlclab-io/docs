---
title: TaishanPi 3M 硬件资料
sidebar_label: 硬件资料
description: JLCLab TaishanPi 3M 的接口位置、40-pin 引脚定义、尺寸、原理图和启动模式。
---

# TaishanPi 3M 硬件资料 {#taishanpi-3m-hardware}

JLCLab TaishanPi 3M 的硬件细节。

## 接口位置 {#interface-locations}

TODO(source needed)：带英文标注的接口位置图。

公开资料里用文字写明的位置：

- 供电接标有 PWR 的 USB-C 口。另一个标有 OTG+DP 的 USB-C 口用于烧录和 DisplayPort。
- microSD 与 SIM 二合一卡座在板子背面：上层插 microSD 卡，下层插 SIM 卡。
- 两个 MaskROM 焊盘（`MSK`）就在 `RK3576` 丝印正下方。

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

有两种 USB 下载模式，都走标有 OTG+DP 的 USB-C 口：

- **Loader 模式：** 板子上电并接好电脑后，按住 REC，按一下 RESET 再松开，等两秒后松开 REC。
- **MaskROM 模式：** 断电，短接两个 `MSK` 焊盘，把 OTG+DP 口接到电脑，然后上电。
  按 Loader 模式的步骤操作时 REC 按得太久，也会进入 MaskROM 模式。板子上如果跑的是
  [UEFI 固件](./uefi.md)，在开机倒计时里按 F4 也能进入 MaskROM。

MaskROM 模式下电脑会识别到 USB 设备 `2207:350e`。MaskROM 固化在 SoC 的 ROM 里，
无法被覆盖，所以板子总能通过它重新烧录。

板子没有电源键，接上电就开机。
