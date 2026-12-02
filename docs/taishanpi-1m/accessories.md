---
title: TaishanPi 1M accessories
sidebar_label: Accessories
description: Official screens, expansion boards and cables for the JLCLab TaishanPi 1M, with LCSC part numbers.
---

import Accessory from '@site/src/components/Accessory';

# TaishanPi 1M accessories

Official accessories for the JLCLab TaishanPi 1M. None of them has public
Armbian test results on this board. LCSC part numbers link to the product
page.

## Screens

<Accessory
  photo={require('@site/static/img/accessories/screen-10-1in-c41409463.webp').default}
  alt="10.1 inch MIPI DSI touch screen"
  code="C41409463">

- 10.1 inch LCD, 800 x 1280, RGB888, 250 cd/m²; ILI9881C driver IC
- Goodix GT9271 touch, 5-point capacitive
- 4-lane MIPI DSI, 31-pin FPC at 0.3 mm pitch, plus a 6-pin touch cable
- The same screen works on the [TaishanPi 3M](../taishanpi-3m/accessories.md#screens)

</Accessory>

<Accessory
  photo={require('@site/static/img/accessories/screen-3-1in-c42388916.webp').default}
  alt="3.1 inch MIPI screen"
  code="C42388916">

3.1 inch screen on a 75.3 x 43.4 mm adapter board that connects to the
board's 31-pin MIPI and 6-pin touch connectors. The adapter also carries a
microphone and a speaker connector for the TaishanPi.

</Accessory>

## Expansion boards and cables

<Accessory
  photo={require('@site/static/img/accessories/exp-4g-hub-c22440611.webp').default}
  alt="4G HUB 2.0 Ethernet expansion board"
  code="C22440611">

Expansion board for the 39-pin connector on the bottom of the board.
LCKFB's wiki documents it as the
[4G HUB 2.0 (ET100 HS) expansion board](https://wiki.lckfb.com/en/tspi-rk3566/project-case/4g-hub2-0-et100-hs-expansion-board/).

</Accessory>

<Accessory
  code="C54900253">

39-pin FPC cable, 0.3 mm pitch, 20 mm, for the 39-pin expansion
connector (from the model name).

</Accessory>

<Accessory
  photo={require('@site/static/img/accessories/audio-board-c20598942.webp').default}
  alt="LCKFB-TSPI-AUDIO-BOARD-A"
  code="C20598942">

Audio board for the TaishanPi; the listing gives no further details.

</Accessory>

<Accessory name="4-inch MIPI screen adapter board">

A community adapter for a 4 inch 400 x 960 bar screen; see
[below](#4-inch-mipi-screen-adapter-board). TODO(source needed): LCSC part number.

</Accessory>

LCKFB also publishes a power module and an audio module as open-source
designs on its
[open-source hardware page](https://wiki.lckfb.com/en/tspi-rk3566/open-source-hardware/).

## 4G HUB 2.0 expansion board

From the LCKFB wiki:
[4G HUB 2.0 ET100 HS expansion board](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/4g-hub2-0-et100-hs-expansion-board/).
Applies to: the LCKFB vendor images (Buildroot, Ubuntu, Debian, Android).
Not tested on Armbian.

The board on the bottom 39-pin connector needs an updated kernel: the new
kernel adds automatic Ethernet delay tuning and enables the power of the
USB hub.

1. Write an LCKFB image (Buildroot, Ubuntu, Debian or Android) from folder
   `06章.【立创-泰山派】系统镜像` of the [download center](./downloads.md)
   ([installing a system](./getting-started/install-system.md)). A board
   that already has an image can skip this.
2. Write the new `boot.img` on its own, as in the "download the kernel
   only" part of the [Linux SDK guide](./low-level-dev/linux-sdk.md).
3. The patches and the `boot.img` files are in the download center under
   `第09章.【立创-泰山派】项目案例` -> `【底部扩展板】项目资料` ->
   `【底部39脚】4G_HUB2.0_ET100_HS扩展板`. Choose the file for your system.

The board's design files are published as open hardware
([open-source hardware](./hardware/open-source-hardware.md)).

## 4-inch MIPI screen adapter board

From the LCKFB wiki (community contribution by flyn):
[MIPI 4-inch bar screen adapter board](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/mipi-4inch-long-screen-adapter-board.html).
Applies to: the LCKFB vendor Android image. Not tested on Armbian.

![TaishanPi 1M driving the 4 inch bar screen through the adapter board](/img/taishanpi-1m/accessories/mipi-4inch-adapter.webp)

The adapter connects the H0400S001 screen, a 4 inch 400 x 960 bar
display, to the board's MIPI DSI connector. PCB project and folder name:
`H0400S001`.

| Item | Value |
|---|---|
| Size | 4 inch |
| Module outline | 42.9 (H) x 102.08 (V) x 1.58 (T) mm |
| Interface | MIPI, or RGB + 3-wire SPI |
| Maximum backlight current | 20 mA |

The wiki links a Taobao listing for the screen
([m.tb.cn](https://m.tb.cn/h.5wJOMMEK7vNvDyQ?tk=4MmhWndtVTB)). That
listing sells the S002 version (RGB interface, initialised over SPI, with
touch); the project uses S001, which brings out the MIPI interface, so ask
the seller for S001.

The EasyEDA Pro project is in the [download center](./downloads.md) under
`第03章.【立创·泰山派】文档手册` -> `【共建】文档附件` ->
`【共建】MIPI 4寸长屏转接板` -> `ProDocument_H0400S001_2024-04-08.epro`
([opening project files](./hardware/open-source-hardware.md#opening-the-project-files)).

### Build the kernel

Copy `tspi-rk3566-dsi-v10.dtsi` to `android\kernel\arch\arm64\boot\dts\rockchip`
in the Android SDK (back up the original), then:

```bash
zf@zf-VirtualBox:~/tspi/android$ cd kernel
zf@zf-VirtualBox:~/tspi/android/kernel$ make ARCH=arm64 BOOT_IMG=../rockdev/Image-rk3566_tspi/boot.img tspi-rk3566-user-v10.img -j18
```

The new image is `android\kernel\boot.img`.

### Write the boot image

1. Open `RKDevTool_Release_v2.92` and import the configuration file
   `Android_Tspi_Kernel.cfg`, which is in the same folder as the project
   files.
2. Select only the Boot entry and choose the `boot.img` from that folder.
3. Put the board into [Loader mode](./getting-started/maskrom.md#loader-mode)
   and run the upgrade.

## Cameras

LCKFB's FAQ mentions an OV5695 MIPI camera and links recommended camera
modules from its Android guide.

TODO(source needed): LCSC part numbers of the official camera modules.
