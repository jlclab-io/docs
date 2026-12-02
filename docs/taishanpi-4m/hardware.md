---
title: TaishanPi 4M hardware
sidebar_label: Hardware
description: Connector locations, dimensions and schematic status of the JLCLab TaishanPi 4M.
---

# TaishanPi 4M hardware

Hardware details of the JLCLab TaishanPi 4M.

## Interface locations

TODO(source needed): an interface location diagram with English labels.
The published diagram has Chinese labels only.

From LCKFB's annotated board photos:

**Top side**

- Rear edge: two RJ45 Ethernet ports, HDMI TX1, HDMI TX0, HDMI RX, two
  USB 3.0 ports and two USB 2.0 ports.
- Left and right edges: the two MIPI DSI screen and touch connectors and
  the four MIPI CSI camera connectors.
- Front edge: four buttons, the onboard microphone, the 3.5 mm jack, the
  IR receiver, two speaker connectors, the debug UART, two LEDs, the
  USB-C OTG+DP port and the 12 V DC jack.
- Also on top: the M.2 E-key slot, eMMC, the two LPDDR5 packages, the fan
  connector and heatsink mounting holes, and the RTC battery connector.

**Bottom side**

- microSD slot, eDP connector, mini PCIe slot, SIM card holder, two CAN
  connectors, two ADC connectors, 2.54 mm speaker pads, and an M.2 slot.
  Its silkscreen reads M-key, PCIe 3.0 x4; LCKFB's annotation on the same
  photo labels it E-key.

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
