---
title: TaishanPi 1M overview
sidebar_label: Overview
description: JLCLab TaishanPi 1M (Rockchip RK3566) specifications, interfaces and where to start.
---

# TaishanPi 1M overview

:::tip Where to buy
LCSC part numbers for each RAM and storage variant are on
[Where to buy](./where-to-buy.md).
:::

The JLCLab TaishanPi 1M is a 70 x 45 mm board built around the Rockchip
RK3566, with micro HDMI, eDP and MIPI DSI outputs, a MIPI CSI camera
connector, a 40-pin header and a 39-pin expansion connector on the bottom.
LCKFB's English pages call it the "LCSC Taishan-RK3566-Linux Dev Board";
it was first sold as the Taishan Pi.

<img className="board-photo" src={require('@site/static/img/boards/taishanpi-1m.webp').default} alt="TaishanPi 1M board" />

## Specifications

| | |
|---|---|
| SoC | Rockchip RK3566, 22 nm |
| CPU | 4x Cortex-A55, up to 1.8 GHz |
| GPU | Arm Mali-G52 2EE; OpenGL ES 1.1/2.0/3.2, OpenCL 2.0, Vulkan 1.1 |
| NPU | up to 1 TOPS |
| Video | decode 4K at 60 fps H.265, H.264, VP9; encode 1080p at 60 fps H.265, H.264 |
| Camera ISP | 8 MP with HDR |
| RAM | LPDDR4/4X, 1, 2, 4 or 8 GB |
| Storage | eMMC 8, 16, 32, 64 or 128 GB, or none; microSD up to 512 GB |
| Power | USB-C, 5 V 3 A; or a GH1.25 connector, see the note below |
| PMIC | Rockchip RK809-5 |
| Board size | 70.0 x 45.0 mm |

:::note Power input on the GH1.25 connector
LCKFB's sources disagree: the English product page says 12 V 2 A, the
Chinese product brief and the board diagram say 5 to 18 V, 2 A.
:::

## Interfaces

| Group | Interface |
|---|---|
| Display | micro HDMI, up to 4K at 60 Hz or 1080p at 120 Hz |
| | eDP, up to 2560 x 1600 at 60 Hz |
| | MIPI DSI, up to 1080p at 60 Hz, with a touch panel connector |
| Camera | MIPI CSI, 4 lanes, 30-pin connector |
| USB | USB 2.0 Type-A |
| Wireless | Wi-Fi 2.4 GHz and Bluetooth module, antenna connector |
| Expansion | 40-pin header: GPIO, I2C, SPI, UART, PWM ([pinout](./hardware.md#40-pin-header)) |
| | 39-pin connector on the bottom: USB 2.0/3.0, 100/1000 Ethernet, SATA, audio, SIM, mini PCIe |
| Audio | speaker connector (1.3 W, from the RK809-5) and microphone connector |
| Other | debug UART, microSD slot, RGB LED |
| | RK809 reset (power) button, system reset button, recovery button; MaskROM pads |

Ethernet, USB 3.0 and the other 39-pin signals need an expansion board on
the bottom connector.

## Next steps

- [Hardware](./hardware.md): pinout, dimensions, schematic, boot modes.
- [Getting started](./getting-started.md): write Armbian to a microSD card
  and boot it.
- [Armbian](./armbian.md): kernels and test status.
