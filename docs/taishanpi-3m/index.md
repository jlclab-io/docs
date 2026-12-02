---
title: TaishanPi 3M overview
sidebar_label: Overview
description: JLCLab TaishanPi 3M (Rockchip RK3576) specifications, interfaces and where to start.
---

# TaishanPi 3M overview

:::tip Where to buy
Part numbers and shop links for the board and its accessories are on
[Where to buy](./where-to-buy.md).
:::

The JLCLab TaishanPi 3M is a single-board computer built around the
Rockchip RK3576. It has Gigabit Ethernet, HDMI, DisplayPort over USB-C, a
MIPI DSI screen connector, three MIPI CSI camera connectors, a mini PCIe
slot and a 40-pin header. It is sold as "LCSC-TaishanPi-3M" and appears
in older material as the LCKFB Taishan Pi 3M.

<img className="board-photo" src={require('@site/static/img/boards/taishanpi-3m.webp').default} alt="TaishanPi 3M board, top side" />

## Specifications

| | |
|---|---|
| SoC | Rockchip RK3576, 8 nm |
| CPU | 4x Cortex-A72 + 4x Cortex-A53, up to 2.2 GHz |
| GPU | Arm Mali-G52 MC3; OpenGL ES 1.1/2.0/3.2, OpenCL 2.0, Vulkan 1.1 |
| NPU | up to 6 TOPS |
| Video decode | 8K at 30 fps H.265, VP9, AV1, AVS2; 4K at 60 fps H.264 |
| Camera ISP | 16 MP with HDR, shared by the three camera connectors |
| RAM | LPDDR5, 2, 4, 8 or 16 GB |
| Storage | eMMC 32, 64 or 128 GB; microSD slot |
| Power | USB-C (port marked PWR), 5 V, up to 4 A, power only |
| PMIC | Rockchip RK806S-5 |
| PCB | 10 layers, 85.0 x 57.0 mm |

## Interfaces

| Group | Interface |
|---|---|
| Display | HDMI, up to 4K at 120 Hz |
| | DisplayPort on the USB-C port marked OTG+DP, up to 4K at 120 Hz |
| | MIPI DSI, up to 2560 x 1600 at 60 Hz, with a touch panel connector |
| Camera | 3x MIPI CSI, 4 lanes each |
| USB | 1x USB 3.0 Type-A (host) |
| | 3x USB 2.0 Type-A (host) |
| | 1x USB-C OTG, also used for flashing and DisplayPort |
| Network | Gigabit Ethernet (10/100/1000 Mbit/s) |
| | Wi-Fi 2.4 and 5 GHz and Bluetooth 5.2, AMPAK AP6256 module, external antenna connector |
| Expansion | Mini PCIe slot for a PCIe Wi-Fi card, a 4G module or mSATA |
| | Combined microSD and SIM card holder |
| | 40-pin header: GPIO, I2C, SPI, UART, PWM, CAN ([pinout](./hardware.md#40-pin-header)) |
| Audio | ES8388 codec, onboard microphone, 3.5 mm jack (stereo out and microphone in) |
| Other | Debug UART header, RTC battery connector, 5 V fan connector |
| | RESET and REC buttons; PWRON and MaskROM pads; power and status LEDs |

The box holds the board and a 2.4 GHz antenna.

## Next steps

- [Hardware](./hardware.md): pinout, dimensions, schematic, boot modes.
- [Getting started](./getting-started.md): write Armbian to a microSD card
  and boot it.
- [Armbian](./armbian.md): what works on the vendor and edge kernels.
- [UEFI firmware](./uefi.md): an alternative boot firmware, for Armbian
  through GRUB and for Windows on Arm.

## Community projects

These projects are maintained outside JLCLab:

- [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576): UEFI firmware
  for RK3576 boards, including this one.
- [flash.gahingwoo.com](https://flash.gahingwoo.com/): browser page that
  writes the UEFI firmware over USB (WebUSB, Chrome or Edge).
- [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio): desktop
  app that writes the firmware, Armbian or Windows to the board over USB.
- [woa-rk3576](https://github.com/gahingwoo/woa-rk3576): Windows on Arm
  drivers and a WinPE installer for RK3576 boards.
- [wddm-mali-g52](https://github.com/gahingwoo/wddm-mali-g52): Windows
  display and GPU driver for the Mali-G52.
- [woa-rk3576-npu](https://github.com/gahingwoo/woa-rk3576-npu): Windows
  NPU driver and an LLM runtime port.
