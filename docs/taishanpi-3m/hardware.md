---
title: TaishanPi 3M hardware
sidebar_label: Hardware
description: Connector locations, 40-pin header pinout, dimensions, schematic and boot modes of the JLCLab TaishanPi 3M.
---

# TaishanPi 3M hardware

Hardware details of the JLCLab TaishanPi 3M.

## Interface locations

TODO(source needed): an interface location diagram with English labels.
The published diagram has Chinese labels only.

From LCKFB's annotated board photos:

**Top side**

- One short edge: RJ45 Ethernet, a stack of two USB 2.0 ports, and a stack
  of one USB 2.0 and one USB 3.0 port.
- One long edge: the 40-pin header.
- The other long edge, from the corner: USB-C power (PWR), USB-C OTG+DP,
  HDMI, the debug UART header, the MIPI CSI1 connector and the RTC battery
  connector.
- Near the audio jack: the 3.5 mm jack, the onboard microphone, the REC
  button, the RK806S-5 PMIC and two LEDs.
- Also on top: the Wi-Fi antenna connector, the fan connector (marked
  FAN) and the USB hub chip.

**Bottom side**

- MIPI DSI screen connector, MIPI CSI2 and CSI3 connectors.
- Mini PCIe slot.
- Combined microSD and SIM card holder.
- Touch panel (TP) connector.
- PWRON pads.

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

LCKFB's product page lists CAN among the header functions, but the
pinout sheet above shows no CAN pins. TODO(source needed): which pins carry
CAN.

## Schematic and PCB

LCKFB publishes the schematic and PCB as an open-source project on OSHWHub:
[project_gzzvrwqn](https://oshwhub.com/li-chuang-kai-fa-ban/project_gzzvrwqn).

## Serial console

The debug UART runs at 1500000 baud, 8N1. It is the three-pin header next
to the HDMI port, marked `G R T` on the silkscreen. Use a 3.3 V USB-serial
adapter.

TODO(source needed): confirm from the schematic whether `R` and `T` are the
board's RX and TX (connect them crossed to the adapter's TX and RX).

## Boot modes and recovery

The RK3576 BootROM tries the eMMC before the microSD card. See
[Getting started](./getting-started.md#before-you-start) for what this
means for booting Armbian from a card.

Two USB download modes are available, both over the USB-C port marked
OTG+DP:

- **Loader mode:** with the board powered and connected to a computer,
  hold REC, press and release RESET, wait two seconds, then release REC.
- **MaskROM mode:** power off, short the two `MSK` pads, connect the
  OTG+DP port to the computer and power on. Holding REC for too long in
  the loader mode sequence also ends in MaskROM mode. A board that runs the
  [UEFI firmware](./uefi.md) also enters MaskROM when F4 is pressed during
  its boot countdown.

In MaskROM mode the computer sees USB device `2207:350e`. MaskROM is in the
SoC's ROM and cannot be overwritten, so a board can always be written
again from it.

There is no power button: the board turns on when power is applied.
