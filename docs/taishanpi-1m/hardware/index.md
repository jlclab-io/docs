---
title: TaishanPi 1M hardware
sidebar_label: Hardware
description: Connector list, 40-pin header pinout, dimensions, schematic and boot modes of the JLCLab TaishanPi 1M.
---

import {BoardView} from '@site/src/components/BoardCallouts';
import {tspi1mFront, tspi1mRear} from '@site/src/data/callouts';

# TaishanPi 1M hardware

**Applies to:** any system · **Source:** [LCKFB wiki: IO allocation table](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/io-allocation-table.html)


## Front and rear views

<BoardView id="front" src={require('@site/static/img/hardware/taishanpi-1m-front.webp').default} alt="TaishanPi 1M, top side, with numbered interfaces" points={tspi1mFront}>

| No. | Interface | Notes |
|---|---|---|
| 1 | eDP screen connector | |
| 2 | 2.4 GHz antenna connector | |
| 3 | USB-C power input | 5 V |
| 4 | Power input connector | |
| 5 | Microphone and speaker connector | |
| 6 | Micro HDMI | |
| 7 | Debug UART connector | [Serial console](#serial-console) |
| 8 | USB 2.0 Type-A | |
| 9 | Wi-Fi and Bluetooth module | |
| 10 | 40-pin header | [Pinout](#40-pin-header) |
| 11 | PWR button | |
| 12 | RST button | |
| 13 | REC (recovery) button | Loader mode |
| 17 | RGB LED | [LED](../getting-started/interfaces/led.md) |

</BoardView>

<BoardView id="rear" src={require('@site/static/img/hardware/taishanpi-1m-rear.webp').default} alt="TaishanPi 1M, bottom side, with numbered interfaces" points={tspi1mRear}>

| No. | Interface | Notes |
|---|---|---|
| 14 | microSD card holder | |
| 15 | External debugging contacts | 2.54 mm pads, in silkscreen order: GND, +12V, RTC, GND, MICP, GND, SPKP, SPKN, +5V, RX, TX, GND; [RTC](../getting-started/interfaces/rtc.md) |
| 16 | 39-pin expansion connector | USB 2.0/3.0, Ethernet, SATA and more, through an expansion board |
| 18 | MIPI DSI connector | [MIPI DSI](../getting-started/interfaces/mipi-dsi.md) |
| 19 | Touch panel connector (TP) | [MIPI DSI](../getting-started/interfaces/mipi-dsi.md) |
| 20 | MIPI CSI camera connector | [Camera](../getting-started/interfaces/camera.md) |

</BoardView>

The rear view is the vendor's render of the board.
The MaskROM contact points are near the micro HDMI port.

## Dimensions

70.0 x 45.0 mm. The mounting holes are 60.8 mm apart along the long side
and 35.9 mm along the short side.

## 40-pin header

Default functions, from the vendor's pin assignment table.

| Function | GPIO | Pin | Pin | GPIO | Function |
|---|---|---|---|---|---|
| 3.3V | | 1 | 2 | | 5V |
| I2C2_SDA_M0 | GPIO0_B6 | 3 | 4 | | 5V |
| I2C2_SCL_M0 | GPIO0_B5 | 5 | 6 | | GND |
| GPIO | GPIO1_A4 | 7 | 8 | GPIO3_B7 | UART3_TX_M1 |
| GND | | 9 | 10 | GPIO3_C0 | UART3_RX_M1 |
| GPIO | GPIO3_A1 | 11 | 12 | GPIO3_C4 | PWM14_M0 |
| GPIO | GPIO3_A2 | 13 | 14 | | GND |
| GPIO | GPIO3_A3 | 15 | 16 | GPIO3_A4 | GPIO |
| 3.3V | | 17 | 18 | GPIO3_A5 | GPIO |
| SPI3_MOSI_M1 | GPIO4_C3 | 19 | 20 | | GND |
| SPI3_MISO_M1 | GPIO4_C5 | 21 | 22 | GPIO3_A6 | GPIO |
| SPI3_CLK_M1 | GPIO4_C2 | 23 | 24 | GPIO4_C6 | SPI3_CS0_M1 |
| GND | | 25 | 26 | GPIO3_A7 | not assigned |
| I2C3_SDA_M1 | GPIO3_B6 | 27 | 28 | GPIO3_B5 | I2C3_SCL_M1 |
| GPIO | GPIO3_B0 | 29 | 30 | | GND |
| GPIO | GPIO3_C2 | 31 | 32 | GPIO3_C5 | PWM15_IR_M0 |
| PWM8_M0 | GPIO3_B1 | 33 | 34 | | GND |
| PWM9_M0 | GPIO3_B2 | 35 | 36 | GPIO3_C3 | GPIO |
| GPIO | GPIO0_B7 | 37 | 38 | GPIO3_B3 | GPIO |
| GND | | 39 | 40 | GPIO3_B4 | GPIO |

### Other functions on the header

The vendor's multiplexing table lists these alternatives in addition to the
defaults above:

| Pin | GPIO | Alternatives |
|---|---|---|
| 3 | GPIO0_B6 | PWM2_M1 |
| 5 | GPIO0_B5 | PWM1_M1 |
| 7 | GPIO1_A4 | SPDIF_TX_M0, PDM_CLK1_M0 |
| 8 | GPIO3_B7 | PDM_SDI2_M2, PWM12_M0 |
| 10 | GPIO3_C0 | PDM_SDI3_M2, PWM13_M0 |
| 12 | GPIO3_C4 | PDM_CLK1_M2, UART7_TX_M1 |
| 13 | GPIO3_A2 | I2S3_MCLK_M0 |
| 15 | GPIO3_A3 | I2S3_SCLK_M0 |
| 16 | GPIO3_A4 | I2S3_LRCK_M0 |
| 18 | GPIO3_A5 | I2S3_SDO_M0 |
| 19 | GPIO4_C3 | PWM15_IR_M1 |
| 21 | GPIO4_C5 | PWM12_M1, UART9_TX_M1 |
| 22 | GPIO3_A6 | I2S3_SDI_M0 |
| 23 | GPIO4_C2 | PWM14_M1 |
| 24 | GPIO4_C6 | UART9_RX_M1, PWM13_M1 |
| 27 | GPIO3_B6 | PWM11_IR_M0 |
| 28 | GPIO3_B5 | PWM10_M0 |
| 29 | GPIO3_B0 | ETH1_REFCLKO_25M_M0 |
| 31 | GPIO3_C2 | UART5_TX_M1 |
| 32 | GPIO3_C5 | SPDIF_TX_M1, UART7_RX_M1 |
| 33 | GPIO3_B1 | UART4_RX_M1 |
| 35 | GPIO3_B2 | UART4_TX_M1 |
| 36 | GPIO3_C3 | UART5_RX_M1 |
| 37 | GPIO0_B7 | PWM0_M0 |
| 38 | GPIO3_B3 | I2C5_SCL_M0, PDM_SDI0_M2 |
| 40 | GPIO3_B4 | I2C5_SDA_M0, PDM_SDI1_M2 |

:::danger Logic level
LCKFB warns that the GPIO pins take at most 3 V input. Higher voltages
damage the board. The 5 V pins are a supply, not a signal level.
:::

## Schematic and PCB

LCKFB publishes the board as an open-source project:
[oshwlab.com/lckfb-team/taishanpi](https://oshwlab.com/lckfb-team/taishanpi).
The project is locked; use "Save As" to get an editable copy.

Two expansion boards are also published, with project files on Google
Drive, linked from the vendor's
[open-source hardware page](https://wiki.lckfb.com/en/tspi-rk3566/open-source-hardware/):
a power module and an audio module. Details:
[open-source hardware](./open-source-hardware.md).

## Serial console

The debug UART runs at 1500000 baud, 8N1. Connector, cable and terminal
setup: [debug UART](../getting-started/interfaces/debug-uart.md).

## Boot modes and recovery

Loader mode, MaskROM mode and booting from microSD:
[MaskROM and Loader mode](../getting-started/maskrom.md).
