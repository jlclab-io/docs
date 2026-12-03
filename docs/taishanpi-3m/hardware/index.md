---
title: TaishanPi 3M hardware
sidebar_label: Hardware
description: Connector locations, 40-pin header pinout, dimensions, schematic and boot modes of the JLCLab TaishanPi 3M.
---

import {BoardView} from '@site/src/components/BoardCallouts';
import {tspi3mFront, tspi3mRear} from '@site/src/data/callouts';

# TaishanPi 3M hardware

**Applies to:** any system

Hardware details of the JLCLab TaishanPi 3M. The parts list of a
production batch is on [Bill of materials](./bom.md).

## Front and rear views

<BoardView id="front" src={require('@site/static/img/hardware/taishanpi-3m-front.webp').default} alt="TaishanPi 3M, top side, with numbered interfaces" points={tspi3mFront}>

| No. | Interface | Notes |
|---|---|---|
| 1 | 40-pin header | [Pinout](#40-pin-header) |
| 2 | Gigabit Ethernet (RJ45) | |
| 3 | 2x USB 2.0 Type-A | |
| 4 | USB 2.0 Type-A and USB 3.0 Type-A | USB 3.0 is the lower port of the stack |
| 5 | Wi-Fi and Bluetooth antenna connector | |
| 6 | Wi-Fi and Bluetooth module (AP6256) | |
| 7 | RESET button | |
| 8 | Onboard microphone | |
| 9 | REC button | Loader and MaskROM modes |
| 10 | 3.5 mm headphone and microphone jack | |
| 11 | Power and status LEDs | |
| 12 | USB-C power input (PWR) | 5 V |
| 13 | USB-C OTG and DisplayPort (OTG+DP) | Flashing, DisplayPort |
| 14 | HDMI | |
| 15 | Debug UART header | [Serial console](#serial-console) |
| 16 | MIPI CSI camera connector | |
| 17 | Fan connector | 5 V |
| 18 | RTC battery connector | |

</BoardView>

<BoardView id="rear" src={require('@site/static/img/hardware/taishanpi-3m-rear.webp').default} alt="TaishanPi 3M, bottom side, with numbered interfaces" points={tspi3mRear}>

| No. | Interface | Notes |
|---|---|---|
| 19 | Mini PCIe slot | 4G module, PCIe Wi-Fi card or mSATA |
| 20 | MIPI DSI screen connector and two MIPI CSI camera connectors | Along this edge |
| 21 | microSD and SIM card holder | microSD upper, SIM lower |
| 22 | Touch panel (TP) connector | |

</BoardView>

The two MaskROM pads (`MSK`) are directly under the `RK3576` silkscreen.

## Dimensions

85.0 x 57.0 mm. TODO(source needed): mounting hole positions and board
thickness.

## 40-pin header

From LCKFB's pin definition sheet for board version 1.0.0. The SoC pin
names follow the Rockchip `GPIOx_yz` convention; the function column shows
the default use listed by LCKFB, with the pin mux option in brackets.

| Function | GPIO | Pin | Pin | GPIO | Function |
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

:::warning Logic level
The header signals are 3.3 V. Do not connect 5 V signals to the GPIO pins.
:::

## Schematic and PCB

LCKFB publishes the schematic and PCB as an open-source project on OSHWHub:
[project_gzzvrwqn](https://oshwhub.com/li-chuang-kai-fa-ban/project_gzzvrwqn).

## Serial console

The debug UART runs at 1500000 baud, 8N1. Use a 3.3 V USB-serial adapter.

The header (number 15 above) has three pins marked `G`, `R` and `T`.
Connect the adapter's GND to `G`, its TXD to `R` and its RXD to `T`
([Debug serial console](../getting-started/interfaces/debug-serial.md)).

## Boot modes and recovery

MaskROM and loader modes: [MaskROM and loader mode](../getting-started/maskrom.md).
