---
title: TaishanPi 4M hardware
sidebar_label: Hardware
description: Connector locations, dimensions and schematic status of the JLCLab TaishanPi 4M.
---

import {BoardView} from '@site/src/components/BoardCallouts';
import {tspi4mFront, tspi4mRear} from '@site/src/data/callouts';

# TaishanPi 4M hardware

Hardware details of the JLCLab TaishanPi 4M.

## Front and rear views

<BoardView id="front" src={require('@site/static/img/hardware/taishanpi-4m-front.webp').default} alt="TaishanPi 4M, top side, with numbered interfaces" points={tspi4mFront}>

| No. | Interface | Notes |
|---|---|---|
| 1 | 2x Gigabit Ethernet (RJ45) | |
| 2 | 2x HDMI output (TX1, TX0) | |
| 3 | HDMI input (RX) | |
| 4 | 2x USB 3.0 Type-A | |
| 5 | 2x USB 2.0 Type-A | |
| 6 | MIPI DSI screen and touch connector 0 | |
| 7 | 2x MIPI CSI camera connectors | |
| 8 | M.2 E-key slot | Wi-Fi card |
| 9 | Fan connector | |
| 10 | MIPI DSI screen and touch connector 1 | |
| 11 | 2x MIPI CSI camera connectors | |
| 12 | RTC battery connector | |
| 13 | 4 buttons | Reset, REC, MSK, PWRON |
| 14 | Onboard microphone | |
| 15 | 3.5 mm headphone jack | |
| 16 | 2x speaker connectors | |
| 17 | IR receiver | |
| 18 | Debug UART connector | |
| 19 | 2 LEDs | |
| 20 | USB-C OTG and DisplayPort (OTG+DP) | |
| 21 | DC 12 V power input | |

</BoardView>

<BoardView id="rear" src={require('@site/static/img/hardware/taishanpi-4m-rear.webp').default} alt="TaishanPi 4M, bottom side, with numbered interfaces" points={tspi4mRear}>

| No. | Interface | Notes |
|---|---|---|
| 22 | microSD card holder | |
| 23 | eDP screen connector | |
| 24 | M.2 slot | |
| 25 | Mini PCIe slot | |
| 26 | 2x CAN connectors | |
| 27 | 2x ADC connectors | |
| 28 | SIM card holder | |
| 29 | Speaker pads, 2.54 mm | |

</BoardView>

## Dimensions

120.0 x 85.0 mm. TODO(source needed): mounting hole positions and board
thickness.

## Expansion connectors

LCKFB's specification table lists no 40-pin header for this board. The
LCKFB wiki has an expansion IO page (I2C-IO) for the 4M, marked "to be
updated".

| Connector | Type | Notes |
|---|---|---|
| CAN x2 | GH1.25, 5-pin | |
| ADC x2 | GH1.25, 3-pin | 1.8 V maximum input |

TODO(source needed): pinout of the CAN and ADC connectors.

## Schematic and PCB

TODO(source needed): LCKFB's open-source hardware page for the 4M has a
schematic and PCB entry, but the link on it is empty.

LCKFB's download center for the board is a Baidu Netdisk share:
[pan.baidu.com](https://pan.baidu.com/s/1rN2OXfdXVl_FwvmPJ2Dfaw?pwd=LJPI)
(extraction code `LJPI`).

## Serial console

TODO(source needed): baud rate and pin order of the debug UART.

## Boot modes and recovery

The board has REC and MSK buttons for Rockchip's loader and MaskROM modes.

TODO(source needed): the button sequence and which USB port to use.
