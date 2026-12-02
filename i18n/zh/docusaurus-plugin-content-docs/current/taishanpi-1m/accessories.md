---
title: TaishanPi 1M 配件
sidebar_label: 配件
description: JLCLab TaishanPi 1M 的官方屏幕、摄像头和扩展板，附立创商城编号。
---

# TaishanPi 1M 配件 {#taishanpi-1m-accessories}

JLCLab TaishanPi 1M 的官方配件。这些配件在这块板上都没有公开的 Armbian 测试结果，所以 Armbian 一栏都是"未测试"。

## 屏幕 {#screens}

### 10.1 寸 MIPI DSI 触摸屏，800 x 1280 {#101-inch-mipi-dsi-touch-screen-800-x-1280}

| | |
|---|---|
| 商品编号 | [C41409463](https://www.lcsc.com/product-detail/C41409463.html) |
| 型号 | LCKFB-TSPI-10.1inch-MIPI-TP |
| 面板 | 10.1 寸 LCD，800 x 1280，RGB888，250 cd/m² |
| 驱动芯片 | ILI9881C |
| 触摸 | Goodix GT9271，五点电容触摸 |
| 接口 | 4 lane MIPI DSI，0.3 mm 间距 31-pin FPC，另有一根 6-pin 触摸排线 |
| Armbian | 这块板上未测试 |

LCKFB 的产品资料展示了它接在这块板上的样子。同一块屏在
[TaishanPi 3M](../taishanpi-3m/accessories.md#screens) 上也能用。

### 3.1 寸 MIPI 屏幕扩展板 {#31-inch-mipi-screen-board}

| | |
|---|---|
| 商品编号 | [C42388916](https://www.lcsc.com/product-detail/C42388916.html) |
| 型号 | LCKFB-mipi-3.1inch-screen |
| 扩展板尺寸 | 75.3 x 43.4 mm |
| 连接 | 接板子的 31-pin MIPI 和 6-pin 触摸接口 |
| Armbian | 这块板上未测试 |

扩展板上还带有给泰山派用的麦克风和喇叭接口。

## 摄像头 {#cameras}

LCKFB 的常见问题里提到了 OV5695 MIPI 摄像头，推荐的摄像头链接在其 Android 使用指南里。

TODO(source needed)：官方摄像头模组的商品编号。

## 扩展板 {#expansion-boards}

- **4 寸 MIPI 屏幕转接板：** 见 LCKFB wiki 的
  [4 寸 MIPI 转接板](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/mipi-4inch-long-screen-adapter-board.html)。
- **电源模块和音频模块：** 开源设计，链接见 LCKFB 的
  [开源硬件页面](https://wiki.lckfb.com/zh-hans/tspi-rk3566/open-source-hardware/)。

TODO(source needed)：带以太网和 USB 3.0 的 39-pin 扩展板的商品编号。
