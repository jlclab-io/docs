---
title: TaishanPi 1M accessories
sidebar_label: Accessories
description: Official screens, expansion boards and cables for the JLCLab TaishanPi 1M, with LCSC part numbers.
---

import Accessory from '@site/src/components/Accessory';

# TaishanPi 1M accessories

Official accessories for the JLCLab TaishanPi 1M. None of them has public
Armbian test results on this board. LCSC part numbers link to the product
page, which has the current price and stock.

## Screens

<Accessory
  photo={require('@site/static/img/accessories/screen-10-1in-c41409463.webp').default}
  alt="10.1 inch MIPI DSI touch screen"
  name="LCKFB-TSPI-10.1inch-MIPI-TP"
  part="LCSC C41409463"
  href="https://www.lcsc.com/product-detail/C41409463.html">

- 10.1 inch LCD, 800 x 1280, RGB888, 250 cd/m²; ILI9881C driver IC
- Goodix GT9271 touch, 5-point capacitive
- 4-lane MIPI DSI, 31-pin FPC at 0.3 mm pitch, plus a 6-pin touch cable
- The same screen works on the [TaishanPi 3M](../taishanpi-3m/accessories.md#screens)

</Accessory>

<Accessory
  photo={require('@site/static/img/accessories/screen-3-1in-c42388916.webp').default}
  alt="3.1 inch MIPI screen"
  name="LCKFB-mipi-3.1inch-screen"
  part="LCSC C42388916"
  href="https://www.lcsc.com/product-detail/C42388916.html">

3.1 inch screen on a 75.3 x 43.4 mm adapter board that connects to the
board's 31-pin MIPI and 6-pin touch connectors. The adapter also carries a
microphone and a speaker connector for the TaishanPi.

</Accessory>

## Expansion boards and cables

<Accessory
  photo={require('@site/static/img/accessories/exp-4g-hub-c22440611.webp').default}
  alt="4G HUB 2.0 Ethernet expansion board"
  name="LCKFB-TSPI-EXP4GHUB2ETH100HS"
  part="LCSC C22440611"
  href="https://www.lcsc.com/product-detail/C22440611.html">

Expansion board for the 39-pin connector on the bottom of the board.
LCKFB's wiki documents it as the
[4G HUB 2.0 (ET100 HS) expansion board](https://wiki.lckfb.com/en/tspi-rk3566/project-case/4g-hub2-0-et100-hs-expansion-board/).

</Accessory>

<Accessory
  name="LCKFB-TSPIEXP-FPC39P0.3MM20MM"
  part="LCSC C54900253"
  href="https://www.lcsc.com/product-detail/C54900253.html">

39-pin FPC cable, 0.3 mm pitch, 20 mm, for the 39-pin expansion
connector (from the model name).

</Accessory>

<Accessory
  photo={require('@site/static/img/accessories/audio-board-c20598942.webp').default}
  alt="LCKFB-TSPI-AUDIO-BOARD-A"
  name="LCKFB-TSPI-AUDIO-BOARD-A"
  part="LCSC C20598942"
  href="https://www.lcsc.com/product-detail/C20598942.html">

Audio board for the TaishanPi; the listing gives no further details.

</Accessory>

<Accessory name="4-inch MIPI screen adapter board">

Described on the LCKFB wiki:
[4-inch MIPI adapter](https://wiki.lckfb.com/en/tspi-rk3566/documentation/mipi-4inch-long-screen-adapter-board.html).
TODO(source needed): LCSC part number.

</Accessory>

LCKFB also publishes a power module and an audio module as open-source
designs on its
[open-source hardware page](https://wiki.lckfb.com/en/tspi-rk3566/open-source-hardware/).

## Cameras

LCKFB's FAQ mentions an OV5695 MIPI camera and links recommended camera
modules from its Android guide.

TODO(source needed): LCSC part numbers of the official camera modules.
