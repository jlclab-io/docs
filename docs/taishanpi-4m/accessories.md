---
title: TaishanPi 4M accessories
sidebar_label: Accessories
description: Wi-Fi cards, 4G module, screens and cameras for the JLCLab TaishanPi 4M, with LCSC part numbers.
---

import Accessory from '@site/src/components/Accessory';

# TaishanPi 4M accessories

Accessories for the JLCLab TaishanPi 4M that LCKFB uses on its wiki. LCSC
part numbers link to the product page. Photos are from the LCKFB wiki
([PCIe page](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/pcie.html),
[purchase links](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/shell/)).

## Wi-Fi and Bluetooth cards

LCKFB sells three Realtek Wi-Fi and Bluetooth cards for this board, each
as a kit with antennas. The model names are LCSC's.
Usage: [Wi-Fi and Bluetooth](./getting-started/interfaces/wifi-bluetooth.md).

<Accessory
  photo={require('@site/static/img/accessories/rtl8852ce-m2-c56508642.webp').default}
  alt="RTL8852CE Wi-Fi card, M.2 E-key"
  code="C56508642">

Realtek RTL8852CE, M.2 E-key slot. Works with every vendor image.

</Accessory>

<Accessory
  photo={require('@site/static/img/accessories/rtl8852be-m2-c56508643.webp').default}
  alt="RTL8852BE Wi-Fi card, M.2 E-key"
  code="C56508643">

Realtek RTL8852BE, M.2 E-key slot. Works with every vendor image.

</Accessory>

<Accessory
  photo={require('@site/static/img/accessories/rtl8852be-mini-pcie-c56508644.webp').default}
  alt="RTL8852BE Wi-Fi card, mini PCIe"
  code="C56508644">

Realtek RTL8852BE, mini PCIe slot; also fits the TaishanPi 3M. Needs a
matching vendor image.

</Accessory>

TODO(source needed): Wi-Fi standard and bands of each card.

## 4G module

<Accessory
  photo={require('@site/static/img/accessories/ec20-module.webp').default}
  alt="Quectel EC20 4G module, mini PCIe"
  code="C2916192">

Quectel EC20 LTE module, mini PCIe. Needs a SIM card with mobile data.
Usage: [4G module](./getting-started/interfaces/4g.md).

</Accessory>

## Screens

The vendor's images support two MIPI DSI touch screens, one per image
([MIPI DSI screens](./getting-started/interfaces/mipi-dsi.md)).

<Accessory
  photo={require('@site/static/img/accessories/screen-10-1in-c41409463.webp').default}
  alt="10.1 inch MIPI DSI touch screen"
  code="C41409463">

10.1 inch MIPI DSI touch screen, 800 x 1280.

</Accessory>

<Accessory
  photo={require('@site/static/img/accessories/screen-3-1in-c42388916.webp').default}
  alt="3.1 inch MIPI DSI touch screen"
  code="C42388916">

3.1 inch MIPI DSI touch screen, 480 x 800. The cables that come with it are
too short for this board; bring your own MIPI and touch cables.

</Accessory>

For eDP, LCKFB brought up an 11.6 inch 1366 x 768 panel with a 30-pin
connector bought on Taobao, the same model as on the TaishanPi 1M, without
support from LCKFB ([eDP](./getting-started/interfaces/edp.md)).

## Cameras

The board has four 4-lane MIPI CSI connectors. The vendor's product page shows
four IMX415 cameras capturing 4K at 30 fps at the same time. LCKFB uses an
IMX415 module from Taobao; the OV5695 camera of the TaishanPi 1M also works
on CSI0 ([Cameras](./getting-started/interfaces/camera.md)).

TODO(source needed): LCSC part numbers of the official camera modules.
