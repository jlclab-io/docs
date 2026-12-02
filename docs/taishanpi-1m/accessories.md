---
title: TaishanPi 1M accessories
sidebar_label: Accessories
description: Official screens, cameras and expansion boards for the JLCLab TaishanPi 1M, with LCSC part numbers.
---

# TaishanPi 1M accessories

Official accessories for the JLCLab TaishanPi 1M. None of them has public
Armbian test results on this board, so the Armbian status of each is "not
tested".

## Screens

### 10.1 inch MIPI DSI touch screen, 800 x 1280

| | |
|---|---|
| LCSC part | [C41409463](https://www.lcsc.com/product-detail/C41409463.html) |
| Model | LCKFB-TSPI-10.1inch-MIPI-TP |
| Panel | 10.1 inch LCD, 800 x 1280, RGB888, 250 cd/m² |
| Driver IC | ILI9881C |
| Touch | Goodix GT9271, 5-point capacitive |
| Interface | 4-lane MIPI DSI, 31-pin FPC at 0.3 mm pitch, plus a 6-pin touch cable |
| Armbian | not tested on this board |

LCKFB's product brief shows it connected to this board. The same screen
works on the [TaishanPi 3M](../taishanpi-3m/accessories.md#screens).

### 3.1 inch MIPI screen board

| | |
|---|---|
| LCSC part | [C42388916](https://www.lcsc.com/product-detail/C42388916.html) |
| Model | LCKFB-mipi-3.1inch-screen |
| Board size | 75.3 x 43.4 mm |
| Connects with | the board's 31-pin MIPI and 6-pin touch connectors |
| Armbian | not tested on this board |

The adapter board also carries a microphone and a speaker connector for
the TaishanPi.

## Cameras

LCKFB's FAQ mentions an OV5695 MIPI camera and links recommended camera
modules from its Android guide.

TODO(source needed): LCSC part numbers of the official camera modules.

## Expansion boards

- **4-inch MIPI screen adapter board:** described on the LCKFB wiki,
  [4-inch MIPI adapter](https://wiki.lckfb.com/en/tspi-rk3566/documentation/mipi-4inch-long-screen-adapter-board.html).
- **Power module and audio module:** open-source designs, linked from
  LCKFB's [open-source hardware page](https://wiki.lckfb.com/en/tspi-rk3566/open-source-hardware/).

TODO(source needed): LCSC part numbers of a 39-pin expansion board with
Ethernet and USB 3.0.
