---
title: TaishanPi 3M 配件
sidebar_label: 配件
description: JLCLab TaishanPi 3M 的官方屏幕、摄像头、无线和 4G 模块、电源和散热配件，附立创商城编号。
---

# TaishanPi 3M 配件 {#taishanpi-3m-accessories}

JLCLab TaishanPi 3M 的官方配件。商品编号链接到 LCSC 商品页，价格和库存以商品页为准。
"Armbian" 一栏写的是 [Armbian 支持页](./armbian.md)给出的情况。

## 屏幕 {#screens}

### 10.1 寸 MIPI DSI 触摸屏，800 x 1280 {#101-inch-mipi-dsi-touch-screen-800-x-1280}

<img className="board-photo" src={require('@site/static/img/accessories/screen-10-1in-c41409463.webp').default} alt="10.1 寸 MIPI DSI 触摸屏正面" />

| | |
|---|---|
| 商品编号 | [C41409463](https://www.lcsc.com/product-detail/C41409463.html) |
| 型号 | LCKFB-TSPI-10.1inch-MIPI-TP |
| 面板 | 10.1 寸 LCD，800 x 1280，RGB888，250 cd/m² |
| 驱动芯片 | ILI9881C |
| 触摸 | Goodix GT9271，五点电容触摸 |
| 接口 | 4 lane MIPI DSI，0.3 mm 间距 31-pin FPC，另有一根 6-pin 触摸排线 |
| 外形尺寸 | 159 x 240 mm |
| Armbian | vendor 和 edge 均可用，含触摸；overlay 为 `dsi-c41409463` |

### 10.1 寸 MIPI DSI 屏，1200 x 1920 {#101-inch-mipi-dsi-screen-1200-x-1920}

Armbian 为它提供了 overlay `dsi-1200x1920-10-1inch`（Goodix 触摸），但注明未在实物上测试。

TODO(source needed)：商品编号和规格。

### 3.1 寸 MIPI 屏幕扩展板，480 x 800 {#31-inch-mipi-screen-board-480-x-800}

| | |
|---|---|
| 商品编号 | [C42388916](https://www.lcsc.com/product-detail/C42388916.html) |
| 型号 | LCKFB-mipi-3.1inch-screen |
| 面板 | 3.1 寸，480 x 800，2 lane MIPI DSI |
| 触摸 | Hynitron CST128 |
| 扩展板尺寸 | 75.3 x 43.4 mm |
| Armbian | overlay `dsi-c42388916`，未在实物上测试；只有显示和背光，edge 下没有触摸驱动 |

LCKFB 的产品资料说明这块扩展板配合 TaishanPi 1M 和立创·庐山派 K230 使用；
Armbian 的 overlay 针对的是 TaishanPi 3M。

## 摄像头 {#cameras}

Armbian 在 vendor 内核下支持 IMX415 传感器的 MIPI 摄像头，并为一款官方配件启用了
GC05A2 传感器驱动。主线 Linux 目前还没有 RK3576 的摄像头采集驱动，所以 edge 下两者都用不了。

TODO(source needed)：官方摄像头模组的商品编号。

## 4G 模块 {#4g-module}

Mini PCIe 插槽可以插 EC20 4G 模块。两个内核下 Armbian 都支持上网、通话和短信
（[详情](./armbian.md#ec20-4g-module)）。SIM 卡插在 microSD 与 SIM 二合一卡座的下层。

TODO(source needed)：官方 EC20 模块的商品编号。

## 无线网卡 {#wi-fi-cards}

板载 AP6256 Wi-Fi 和蓝牙模块。也可以在 Mini PCIe 插槽里换插 PCIe 无线网卡（代替 4G 模块）。

| 商品编号 | 型号 | 说明 |
|---|---|---|
| [C56508644](https://www.lcsc.com/product-detail/C56508644.html) | LCKFB-TSPI4M &3M(MINI PCIE)-RTL8852BE | Realtek RTL8852BE，Mini PCIe，适用于 TaishanPi 4M 和 3M |

Armbian：未测试。vendor 内核下插槽默认按 EC20 配置，插 PCIe 网卡需要改用 `pcie` overlay。

## 电源和散热 {#power-and-cooling}

| 配件 | 编号 | 说明 |
|---|---|---|
| 5 V / 3 A USB-C 电源适配器 | 立创商城：[C55155696](https://item.szlcsc.com/mro/58910852.html) | 15 W，一体式 USB-C 线。板子反复重启或 Wi-Fi、蓝牙起不来时，LCKFB 建议先换这个适配器排查 |
| 散热风扇套件 | 立创商城：[LCKFB-TSPI3M-COOLING-FAN-KIT](https://item.szlcsc.com/58921706.html) | 双风扇、散热片、铜柱和螺丝；SH1.0 线接板上 FAN 接口 |

TODO(source needed)：电源适配器和风扇套件在 LCSC 国际站的编号。C55155696 在 lcsc.com 上没有商品页。

风扇接口只提供 5 V。两个内核下 Armbian 都能驱动风扇。
