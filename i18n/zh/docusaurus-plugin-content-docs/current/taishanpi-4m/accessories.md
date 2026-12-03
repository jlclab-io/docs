---
title: TaishanPi 4M 配件
sidebar_label: 配件
description: JLCLab TaishanPi 4M 的无线网卡、4G 模块、屏幕和摄像头，附 LCSC 编号。
---

import Accessory from '@site/src/components/Accessory';

# TaishanPi 4M 配件 {#taishanpi-4m-accessories}

LCKFB 在 wiki 上为 JLCLab TaishanPi 4M 使用的配件。编号链接到 LCSC 商品页。照片来自 LCKFB wiki（[PCIe 页面](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/pcie.html)、[购买链接](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/shell/)）。

## Wi-Fi 蓝牙模组 {#wi-fi-and-bluetooth-cards}

LCKFB 为这块板出了三款 Realtek Wi-Fi 蓝牙模组，都是带天线的套装。型号名称来自 LCSC。用法见 [Wi-Fi 和蓝牙](./getting-started/interfaces/wifi-bluetooth.md)。

<Accessory
  photo={require('@site/static/img/accessories/rtl8852ce-m2-c56508642.webp').default}
  alt="RTL8852CE Wi-Fi 模组，M.2 E-KEY"
  code="C56508642">

Realtek RTL8852CE，M.2 E-KEY 插槽。所有 LCKFB 镜像都支持。

</Accessory>

<Accessory
  photo={require('@site/static/img/accessories/rtl8852be-m2-c56508643.webp').default}
  alt="RTL8852BE Wi-Fi 模组，M.2 E-KEY"
  code="C56508643">

Realtek RTL8852BE，M.2 E-KEY 插槽。所有 LCKFB 镜像都支持。

</Accessory>

<Accessory
  photo={require('@site/static/img/accessories/rtl8852be-mini-pcie-c56508644.webp').default}
  alt="RTL8852BE Wi-Fi 模组，MINI PCIe"
  code="C56508644">

Realtek RTL8852BE，MINI PCIe 插槽，TaishanPi 3M 也能用。需要对应的 LCKFB 镜像。

</Accessory>

TODO(source needed)：各模组的 Wi-Fi 标准和频段。

## 4G 模块 {#4g-module}

<Accessory
  photo={require('@site/static/img/accessories/ec20-module.webp').default}
  alt="移远 EC20 4G 模块，MINI PCIe"
  code="C2916192">

移远 EC20 LTE 模块，MINI PCIe。需要开通数据流量的 SIM 卡。用法见 [4G 模块](./getting-started/interfaces/4g.md)。

</Accessory>

## 屏幕 {#screens}

LCKFB 的镜像支持两款 MIPI DSI 触摸屏，每个镜像对应一款（[MIPI DSI 屏幕](./getting-started/interfaces/mipi-dsi.md)）。

<Accessory
  photo={require('@site/static/img/accessories/screen-10-1in-c41409463.webp').default}
  alt="10.1 寸 MIPI DSI 触摸屏"
  code="C41409463">

10.1 寸 MIPI DSI 触摸屏，800 x 1280。

</Accessory>

<Accessory
  photo={require('@site/static/img/accessories/screen-3-1in-c42388916.webp').default}
  alt="3.1 寸 MIPI DSI 触摸屏"
  code="C42388916">

3.1 寸 MIPI DSI 触摸屏，480 x 800。附带的排线对这块板来说太短，需要自备 MIPI 排线和触摸排线。

</Accessory>

eDP 方面，LCKFB 调通的是一块在淘宝买的 11.6 寸、1366 x 768、30pin 接口的屏，和 TaishanPi 1M 同款，LCKFB 不提供相关售后（[eDP](./getting-started/interfaces/edp.md)）。

## 摄像头 {#cameras}

板上有四个 4-lane MIPI CSI 接口。LCKFB 的产品页展示了四个 IMX415 摄像头同时以 4K 30 fps 采集。LCKFB 用的是淘宝上的 IMX415 模块；TaishanPi 1M 的 OV5695 摄像头也能在 CSI0 上使用（[摄像头](./getting-started/interfaces/camera.md)）。

TODO(source needed)：官方摄像头模组的 LCSC 编号。
