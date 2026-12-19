---
title: TaishanPi 3M accessories
sidebar_label: Accessories
description: Official screens, cameras, wireless and 4G modules, power and cooling for the JLCLab TaishanPi 3M, with LCSC part numbers.
---

import Accessory from '@site/src/components/Accessory';

# TaishanPi 3M accessories

Official accessories for the JLCLab TaishanPi 3M. LCSC part numbers link to
the LCSC product page. "Armbian"
says what the [Armbian support page](./armbian/index.md) reports.

## Screens

### 10.1 inch MIPI DSI touch screen, 800 x 1280

<Accessory
  photo={require('@site/static/img/accessories/screen-10-1in-c41409463.webp').default}
  alt="10.1 inch MIPI DSI touch screen"
  code="C41409463">

- 10.1 inch LCD, 800 x 1280, RGB888, 250 cd/m²; ILI9881C driver IC
- Goodix GT9271 touch, 5-point capacitive
- 4-lane MIPI DSI, 31-pin FPC at 0.3 mm pitch, plus a 6-pin touch cable; outline 159 x 240 mm
- Armbian: works on vendor and edge, with touch; overlay `dsi-c41409463`

</Accessory>

### 10.1 inch MIPI DSI screen, 1200 x 1920

<Accessory name="10.1 inch MIPI DSI screen, 1200 x 1920" part="TODO(source needed): LCSC part number">

Armbian has an overlay for it, `dsi-1200x1920-10-1inch`, with Goodix touch
([test status](./armbian/index.md#what-works)).

</Accessory>

### 3.1 inch MIPI screen board, 480 x 800

<Accessory
  photo={require('@site/static/img/accessories/screen-3-1in-c42388916.webp').default}
  alt="3.1 inch MIPI screen"
  code="C42388916">

- 3.1 inch, 480 x 800, 2-lane MIPI DSI; Hynitron CST128 touch; board 75.3 x 43.4 mm
- The vendor's product brief describes it for the TaishanPi 1M and the LCKFB Lushan Pi K230 board
- Armbian: overlay `dsi-c42388916` ([test status](./armbian/index.md#what-works))

</Accessory>

## Cameras

<Accessory name="MIPI camera, IMX415" part="TODO(source needed): LCSC part number">

Armbian supports a MIPI camera with the IMX415 sensor on the vendor
kernel, and enables the GC05A2 sensor driver for an official accessory
([test status](./armbian/index.md#what-works)).

</Accessory>

## 4G module

<Accessory
  photo={require('@site/static/img/accessories/ec20-module.webp').default}
  alt="EC20 4G module, mini PCIe"
  name="Quectel EC20CEHDLG-MINIPCIE-C"
  code="C2916192">

The EC20 module the vendor's 3M guide uses. Goes in the mini PCIe slot; the SIM card goes in the lower position of the
combined microSD and SIM holder. Armbian supports data, voice calls and SMS
on both kernels ([details](./armbian/index.md#ec20-4g-module)).

</Accessory>

## Wi-Fi cards

The board has an onboard AP6256 Wi-Fi and Bluetooth module. A PCIe Wi-Fi
card can go in the mini PCIe slot instead of a 4G module.

<Accessory
  code="C56508644">

Realtek RTL8852BE, mini PCIe; the listing names the TaishanPi 4M and 3M.
Under Armbian, a PCIe card needs the `pcie` overlay on the vendor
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
  code="C55160086">

Two fans, heatsink, standoffs and screws; SH1.0 cable to the FAN connector,
which supplies 5 V. Armbian drives the fan on both kernels.

</Accessory>
