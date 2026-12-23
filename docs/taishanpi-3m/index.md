---
title: TaishanPi 3M overview
sidebar_label: Overview
description: JLCLab TaishanPi 3M (Rockchip RK3576) specifications, interfaces and where to start.
---

import {BoardHero} from '@site/src/components/BoardHome';
import {ArmbianBoardId, ArmbianKernels, LatestRelease, LcscModel} from '@site/src/components/Generated';

# TaishanPi 3M overview

The JLCLab TaishanPi 3M is a single-board computer built around the
Rockchip RK3576. It is sold as "LCSC-TaishanPi-3M" and appears in older
material as the LCKFB Taishan Pi 3M.

New board? Start with [Getting started](./getting-started/quick-start.md):
what to buy, the first power-on, and Armbian. Then:

- [Vendor images](./getting-started/install-system.md) (Android, Debian, Ubuntu, Buildroot)
- [Windows](./other-systems/windows.md) and the [UEFI firmware](./other-systems/uefi.md)
- [40-pin pinout](./hardware/index.md#40-pin-header) and [debug serial console](./getting-started/interfaces/debug-serial.md)
- [Troubleshooting](../troubleshooting.md)

<BoardHero
  photo={require('@site/static/img/boards/taishanpi-3m.webp').default}
  alt="TaishanPi 3M board, top side"
  facts={[
    {label: 'SoC', value: 'Rockchip RK3576'},
    {label: 'CPU', value: '4x Cortex-A72 + 4x Cortex-A53'},
    {label: 'NPU', value: 'up to 6 TOPS'},
    {label: 'RAM', value: 'LPDDR5, 2 to 16 GB'},
    {label: 'Display', value: 'HDMI, DisplayPort over USB-C, MIPI DSI'},
    {label: 'Network', value: 'Gigabit Ethernet, Wi-Fi and Bluetooth'},
    {label: 'Armbian', value: <>board ID <ArmbianBoardId soc="rk3576" />, kernels <ArmbianKernels slug="lckfb-taishanpi-3m" /></>},
    {label: 'UEFI', value: <>edk2-rk3576 <LatestRelease repo="edk2-rk3576" /></>},
  ]}
/>

:::tip Where to buy
LCSC part [C54110287](https://www.lcsc.com/product-detail/C54110287.html), <LcscModel code="C54110287" />. Accessories: [Where to buy](./where-to-buy.md).
:::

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
| Storage | eMMC; microSD slot |
| Power | USB-C (port marked PWR), 5 V 3 A (official adapter) |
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
| | Wi-Fi and Bluetooth (AMPAK AP6256), external antenna connector |
| Expansion | Mini PCIe slot for a PCIe Wi-Fi card, a 4G module or mSATA |
| | Combined microSD and SIM card holder |
| | 40-pin header: GPIO, I2C, SPI, UART, PWM ([pinout](./hardware/index.md#40-pin-header)) |
| Audio | ES8388 codec, onboard microphone, 3.5 mm jack (stereo out and microphone in) |
| Other | Debug UART header, RTC battery connector, 5 V fan connector |
| | RESET and REC buttons; PWRON and MaskROM pads; power and status LEDs |

The box holds the board and a 2.4 GHz antenna.

## Community projects

- [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576): UEFI firmware
  for RK3576 boards, including this one. Latest release:
  <LatestRelease repo="edk2-rk3576" />.
- [flash.gahingwoo.com](https://flash.gahingwoo.com/): browser page that
  writes the UEFI firmware over USB (WebUSB, Chrome or Edge).
- [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio): desktop
  app that writes the firmware, Armbian or Windows to the board over USB.
  Latest release: <LatestRelease repo="maskrom-studio" />.
- [woa-rockchip](https://github.com/gahingwoo/woa-rockchip): Windows on Arm
  drivers and a WinPE installer for RK3576 boards. Latest release:
  <LatestRelease repo="woa-rockchip" />.
- [charsiu](https://github.com/gahingwoo/charsiu): LLM runtime for the
  RK3576 NPU on the mainline kernel ([Using the NPU](./app-development/npu.md)). Latest
  release: <LatestRelease repo="charsiu" />.
- [Charsiu Desktop](https://github.com/gahingwoo/charsiu-desktop): chat
  app for charsiu, Linux and Windows. Latest release:
  <LatestRelease repo="charsiu-desktop" />.
- [wddm-mali](https://github.com/gahingwoo/wddm-mali): Windows
  display and GPU driver for the Mali-G52.
- [woa-rockchip-npu](https://github.com/gahingwoo/woa-rockchip-npu): Windows
  NPU driver and an LLM runtime port.
