---
title: TaishanPi 1M 配件
sidebar_label: 配件
description: JLCLab TaishanPi 1M 的官方屏幕、扩展板和排线，附 LCSC 编号。
---

import Accessory from '@site/src/components/Accessory';

# TaishanPi 1M 配件 {#taishanpi-1m-accessories}

JLCLab TaishanPi 1M 的官方配件。这些配件在这块板上都没有公开的 Armbian 测试结果。
编号链接到 LCSC 商品页，价格和库存以商品页为准。

## 屏幕 {#screens}

<Accessory
  photo={require('@site/static/img/accessories/screen-10-1in-c41409463.webp').default}
  alt="10.1 寸 MIPI DSI 触摸屏"
  name="LCKFB-TSPI-10.1inch-MIPI-TP"
  part="LCSC C41409463"
  href="https://www.lcsc.com/product-detail/C41409463.html">

- 10.1 寸 LCD，800 x 1280，RGB888，250 cd/m²；驱动芯片 ILI9881C
- Goodix GT9271 五点电容触摸
- 4 lane MIPI DSI，0.3 mm 间距 31-pin FPC，另有一根 6-pin 触摸排线
- 同一块屏在 [TaishanPi 3M](../taishanpi-3m/accessories.md#screens) 上也能用

</Accessory>

<Accessory
  photo={require('@site/static/img/accessories/screen-3-1in-c42388916.webp').default}
  alt="3.1 寸 MIPI 屏"
  name="LCKFB-mipi-3.1inch-screen"
  part="LCSC C42388916"
  href="https://www.lcsc.com/product-detail/C42388916.html">

3.1 寸屏，配 75.3 x 43.4 mm 的扩展板，接板子的 31-pin MIPI 和 6-pin 触摸接口。
扩展板上还带有给泰山派用的麦克风和喇叭接口。

</Accessory>

## 扩展板和排线 {#expansion-boards-and-cables}

<Accessory
  photo={require('@site/static/img/accessories/exp-4g-hub-c22440611.webp').default}
  alt="4G HUB 2.0 以太网扩展板"
  name="LCKFB-TSPI-EXP4GHUB2ETH100HS"
  part="LCSC C22440611"
  href="https://www.lcsc.com/product-detail/C22440611.html">

接在板子背面 39-pin 接口上的扩展板。LCKFB wiki 上的说明见
[4G HUB2.0 ET100 HS 扩展板](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/4g-hub2-0-et100-hs-expansion-board/)。

</Accessory>

<Accessory
  name="LCKFB-TSPIEXP-FPC39P0.3MM20MM"
  part="LCSC C54900253"
  href="https://www.lcsc.com/product-detail/C54900253.html">

39-pin FPC 排线，0.3 mm 间距，20 mm 长，用于 39-pin 扩展接口（据型号名）。

</Accessory>

<Accessory
  photo={require('@site/static/img/accessories/audio-board-c20598942.webp').default}
  alt="LCKFB-TSPI-AUDIO-BOARD-A"
  name="LCKFB-TSPI-AUDIO-BOARD-A"
  part="LCSC C20598942"
  href="https://www.lcsc.com/product-detail/C20598942.html">

泰山派用的音频板；商品页没有更多说明。

</Accessory>

<Accessory name="4 寸 MIPI 屏幕转接板">

见 LCKFB wiki 的
[4 寸 MIPI 转接板](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/mipi-4inch-long-screen-adapter-board.html)。
TODO(source needed)：LCSC 编号。

</Accessory>

LCKFB 还在[开源硬件页面](https://wiki.lckfb.com/zh-hans/tspi-rk3566/open-source-hardware/)开源了电源模块和音频模块的设计。

## 摄像头 {#cameras}

LCKFB 的常见问题里提到了 OV5695 MIPI 摄像头，推荐的摄像头链接在其 Android 使用指南里。

TODO(source needed)：官方摄像头模组的 LCSC 编号。
