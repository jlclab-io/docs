---
id: contact
title: Help and contact
description: Where to ask about TaishanPi hardware and orders, Armbian, the UEFI firmware, and this site.
---

import {ArmbianMaintainer} from '@site/src/components/Generated';

# Help and contact

Pick the channel by the kind of problem.

## Hardware, orders and the vendor images

JLCLab (LCKFB) handles the boards themselves: hardware faults, orders and
shipping, and the vendor's Android, Debian and Buildroot images.

| Channel | Address |
|---|---|
| Technical support email | [jlc_lckfb@163.com](mailto:jlc_lckfb@163.com), reply within 24 business hours |
| Documentation (Chinese and English) | [wiki.lckfb.com](https://wiki.lckfb.com/en/) |
| Website (English) | [openkits.easyeda.com](https://openkits.easyeda.com/) |
| Website (Chinese) | [lckfb.com](https://lckfb.com/) |
| Purchases | [LCSC](https://www.lcsc.com/), see each board's "Where to buy" page |

## Armbian

| What | Where |
|---|---|
| Questions and problems running Armbian | [Armbian forum](https://forum.armbian.com/) |
| Bugs in the board support | [armbian/build issues](https://github.com/armbian/build/issues) |
| Armbian maintainer of the TaishanPi 3M | <ArmbianMaintainer slug="lckfb-taishanpi-3m" /> |
| Armbian maintainer of the TaishanPi 1M | <ArmbianMaintainer slug="lckfb-taishanpi" /> |
| Armbian maintainer of the TaishanPi 4M | <ArmbianMaintainer slug="lckfb-taishanpi-4m" /> |

Where no maintainer is listed, the forum is the place to ask.

## UEFI firmware and Windows on Arm {#uefi-firmware-and-windows-on-arm-taishanpi-3m}

Use the projects' issue trackers:

- UEFI firmware: [1M](https://github.com/gahingwoo/quartz64_uefi/issues),
  [3M](https://github.com/gahingwoo/edk2-rk3576/issues),
  [4M](https://github.com/gahingwoo/edk2-rk3588/issues). On the 3M and 4M the
  Debug Report writes a folder to attach
  ([how](./troubleshooting.md#save-a-log)).
- Maskrom Studio: [maskrom-studio issues](https://github.com/gahingwoo/maskrom-studio/issues).
- Windows drivers: [woa-rockchip issues](https://github.com/gahingwoo/woa-rockchip/issues).

Author: Ga Hing Woo, [gahingwoo.com](https://gahingwoo.com),
[gahing@gahingwoo.com](mailto:gahing@gahingwoo.com).

## This site

This site is maintained by the [jlclab-io](https://github.com/jlclab-io) organization on GitHub.

Wrong or missing information on these pages:
[open an issue on jlclab-io/docs](https://github.com/jlclab-io/docs/issues/new/choose).
Each page also has an "Edit this page" link at the bottom.
