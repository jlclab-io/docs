---
title: TaishanPi 3M accessories
sidebar_label: Accessories
description: Official screens, cameras, wireless and 4G modules, power and cooling for the JLCLab TaishanPi 3M, with LCSC part numbers.
---

# TaishanPi 3M accessories

Official accessories for the JLCLab TaishanPi 3M. LCSC part numbers link to
the LCSC product page, which has the current price and stock. "Armbian"
says what the [Armbian support page](./armbian.md) reports.

## Screens

### 10.1 inch MIPI DSI touch screen, 800 x 1280

<img className="board-photo" src={require('@site/static/img/accessories/screen-10-1in-c41409463.webp').default} alt="10.1 inch MIPI DSI touch screen, front" />

| | |
|---|---|
| LCSC part | [C41409463](https://www.lcsc.com/product-detail/C41409463.html) |
| Model | LCKFB-TSPI-10.1inch-MIPI-TP |
| Panel | 10.1 inch LCD, 800 x 1280, RGB888, 250 cd/m² |
| Driver IC | ILI9881C |
| Touch | Goodix GT9271, 5-point capacitive |
| Interface | 4-lane MIPI DSI, 31-pin FPC at 0.3 mm pitch, plus a 6-pin touch cable |
| Outline | 159 x 240 mm |
| Armbian | works on vendor and edge, with touch; overlay `dsi-c41409463` |

### 10.1 inch MIPI DSI screen, 1200 x 1920

Armbian has an overlay for it, `dsi-1200x1920-10-1inch`, with Goodix touch.
The overlay is marked as not tested on hardware.

TODO(source needed): LCSC part number and specifications.

### 3.1 inch MIPI screen board, 480 x 800

| | |
|---|---|
| LCSC part | [C42388916](https://www.lcsc.com/product-detail/C42388916.html) |
| Model | LCKFB-mipi-3.1inch-screen |
| Panel | 3.1 inch, 480 x 800, 2-lane MIPI DSI |
| Touch | Hynitron CST128 |
| Board size | 75.3 x 43.4 mm |
| Armbian | overlay `dsi-c42388916`, not tested on hardware; display and backlight only, no touch driver on edge |

LCKFB's product brief describes this board for the TaishanPi 1M and the
LCKFB Lushan Pi K230 board. Armbian's overlay targets the TaishanPi 3M.

## Cameras

Armbian supports a MIPI camera with the IMX415 sensor on the vendor
kernel, and enables the GC05A2 sensor driver for an official
accessory. Mainline Linux has no RK3576 camera capture driver yet, so
neither works on edge.

TODO(source needed): LCSC part numbers of the official camera modules.

## 4G module

The mini PCIe slot takes an EC20 4G module. Armbian supports data,
voice calls and SMS on both kernels ([details](./armbian.md#ec20-4g-module)).
The SIM card goes in the lower position of the combined microSD and SIM
holder.

TODO(source needed): LCSC part number of the official EC20 module.

## Wi-Fi cards

The board has an onboard AP6256 Wi-Fi and Bluetooth module. A PCIe Wi-Fi
card can go in the mini PCIe slot instead of a 4G module.

| LCSC part | Model | Notes |
|---|---|---|
| [C56508644](https://www.lcsc.com/product-detail/C56508644.html) | LCKFB-TSPI4M &3M(MINI PCIE)-RTL8852BE | Realtek RTL8852BE, mini PCIe, for the TaishanPi 4M and 3M |

Armbian: not tested. A PCIe card in the slot needs the `pcie` overlay on
the vendor kernel, where the slot is set up for the EC20 by default.

## Power and cooling

| Item | Part | Notes |
|---|---|---|
| 5 V / 3 A USB-C adapter | LCSC China: [C55155696](https://item.szlcsc.com/mro/58910852.html) | 15 W, fixed USB-C cable. LCKFB recommends trying this adapter first when the board reboots, or Wi-Fi or Bluetooth fail |
| Cooling fan kit | LCSC China: [LCKFB-TSPI3M-COOLING-FAN-KIT](https://item.szlcsc.com/58921706.html) | Two fans, heatsink, standoffs and screws; SH1.0 cable to the FAN connector |

TODO(source needed): international LCSC part numbers for the adapter and
the fan kit. C55155696 has no page on lcsc.com.

The fan connector supplies 5 V only. Armbian drives the fan on both
kernels.
