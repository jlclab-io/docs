---
title: TaishanPi 3M accessories
sidebar_label: Accessories
description: Official screens, cameras, wireless and 4G modules, power and cooling for the JLCLab TaishanPi 3M, with LCSC part numbers.
---

import Accessory from '@site/src/components/Accessory';

# TaishanPi 3M accessories

Official accessories for the JLCLab TaishanPi 3M. LCSC part numbers link to
the LCSC product page, which has the current price and stock. "Armbian"
says what the [Armbian support page](./armbian.md) reports.

## Screens

### 10.1 inch MIPI DSI touch screen, 800 x 1280

<Accessory
  photo={require('@site/static/img/accessories/screen-10-1in-c41409463.webp').default}
  alt="10.1 inch MIPI DSI touch screen"
  name="LCKFB-TSPI-10.1inch-MIPI-TP"
  part="LCSC C41409463"
  href="https://www.lcsc.com/product-detail/C41409463.html">

- 10.1 inch LCD, 800 x 1280, RGB888, 250 cd/m²; ILI9881C driver IC
- Goodix GT9271 touch, 5-point capacitive
- 4-lane MIPI DSI, 31-pin FPC at 0.3 mm pitch, plus a 6-pin touch cable; outline 159 x 240 mm
- Armbian: works on vendor and edge, with touch; overlay `dsi-c41409463`

</Accessory>

### 10.1 inch MIPI DSI screen, 1200 x 1920

<Accessory name="10.1 inch MIPI DSI screen, 1200 x 1920" part="TODO(source needed): LCSC part number">

Armbian has an overlay for it, `dsi-1200x1920-10-1inch`, with Goodix touch.
The overlay is marked as not tested on hardware.

</Accessory>

### 3.1 inch MIPI screen board, 480 x 800

<Accessory
  photo={require('@site/static/img/accessories/screen-3-1in-c42388916.webp').default}
  alt="3.1 inch MIPI screen"
  name="LCKFB-mipi-3.1inch-screen"
  part="LCSC C42388916"
  href="https://www.lcsc.com/product-detail/C42388916.html">

- 3.1 inch, 480 x 800, 2-lane MIPI DSI; Hynitron CST128 touch; board 75.3 x 43.4 mm
- LCKFB's product brief describes it for the TaishanPi 1M and the LCKFB Lushan Pi K230 board
- Armbian: overlay `dsi-c42388916`, not tested on hardware; display and backlight only, no touch driver on edge

</Accessory>

## Cameras

<Accessory name="MIPI camera, IMX415" part="TODO(source needed): LCSC part number">

Armbian supports a MIPI camera with the IMX415 sensor on the vendor
kernel, and enables the GC05A2 sensor driver for an official accessory.
Mainline Linux has no RK3576 camera capture driver yet, so neither works on
edge.

</Accessory>

## 4G module

<Accessory
  photo={require('@site/static/img/accessories/ec20-module.webp').default}
  alt="EC20 4G module, mini PCIe"
  name="Quectel EC20CEHDLG-MINIPCIE-C"
  part="LCSC C2916192"
  href="https://www.lcsc.com/product-detail/C2916192.html">

The EC20 module LCKFB's 3M guide uses. Goes in the mini PCIe slot; the SIM card goes in the lower position of the
combined microSD and SIM holder. Armbian supports data, voice calls and SMS
on both kernels ([details](./armbian.md#ec20-4g-module)).

</Accessory>

## Wi-Fi cards

The board has an onboard AP6256 Wi-Fi and Bluetooth module. A PCIe Wi-Fi
card can go in the mini PCIe slot instead of a 4G module.

<Accessory
  name="LCKFB-TSPI4M &3M(MINI PCIE)-RTL8852BE"
  part="LCSC C56508644"
  href="https://www.lcsc.com/product-detail/C56508644.html">

Realtek RTL8852BE, mini PCIe; the listing names the TaishanPi 4M and 3M.
Armbian: not tested. A PCIe card needs the `pcie` overlay on the vendor
kernel, where the slot is set up for the EC20 by default.

</Accessory>

## Power and cooling

<Accessory
  name="5 V / 3 A USB-C power adapter"
  part="LCSC China C55155696"
  href="https://item.szlcsc.com/mro/58910852.html">

15 W, fixed USB-C cable. LCKFB recommends trying this adapter first when
the board reboots, or Wi-Fi or Bluetooth fail.
TODO(source needed): an lcsc.com part number; C55155696 has no page on
lcsc.com.

</Accessory>

<Accessory
  photo={require('@site/static/img/accessories/fan-kit-c55160086.webp').default}
  alt="TaishanPi 3M cooling fan kit"
  name="LCKFB-TSPI3M-COOLING-FAN-KIT"
  part="LCSC C55160086"
  href="https://www.lcsc.com/product-detail/C55160086.html">

Two fans, heatsink, standoffs and screws; SH1.0 cable to the FAN connector,
which supplies 5 V. Armbian drives the fan on both kernels.

</Accessory>
