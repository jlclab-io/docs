---
title: TaishanPi 4M hardware
sidebar_label: Hardware
description: Connector locations, dimensions and schematic status of the JLCLab TaishanPi 4M.
---

# TaishanPi 4M hardware

Hardware details of the JLCLab TaishanPi 4M.

## Interface locations

TODO(source needed): an interface location diagram with English labels.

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
