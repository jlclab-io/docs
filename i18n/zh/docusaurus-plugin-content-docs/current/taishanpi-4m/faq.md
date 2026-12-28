---
title: TaishanPi 4M 常见问题
sidebar_label: 常见问题
description: JLCLab TaishanPi 4M 和原厂镜像的常见问题。
---

# TaishanPi 4M 常见问题 {#taishanpi-4m-faq}

故障和处理办法见[故障排除](../troubleshooting.md)。

以下回答来自 LCKFB wiki 各页面里的说明，每条都链接到对应页面。

## DisplayPort 和 ADB 能同时用吗？ {#can-displayport-and-adb-be-used-at-the-same-time}

不能。两者都走标有 OTG+DP 的 USB-C 口（[DisplayPort](./getting-started/interfaces/displayport.md)）。

## 开发板不从 microSD 卡启动 {#the-board-ignores-my-microsd-card}

RK3588 先从 eMMC 启动。从卡启动前，先用 RKDevTool 擦除 eMMC（[从 microSD 启动](./getting-started/boot-from-microsd.md)）。

## HDMI 和 DP 有黑边 {#hdmi-and-dp-show-black-borders}

MIPI 或 eDP 屏会限制其他输出的分辨率。换一个不带屏幕配置的镜像，或者在设备树里关掉屏幕（[显示配置](./low-level-dev/display-config.md)）。

## 某个输出没有画面 {#one-output-stays-dark}

每条显示通道（vp0 到 vp3）同一时间只能给一个输出用，这个输出的通道可能被别的输出占用了（[显示通道](./low-level-dev/display-config.md#display-paths)）。

## 两个网口能用同一个 IP 地址吗？ {#can-both-ethernet-ports-use-the-same-ip-address}

不能（[以太网](./getting-started/interfaces/ethernet.md)）。

## 摄像头打不开 {#the-camera-does-not-open}

断电，重新插拔摄像头排线后再试（[摄像头](./getting-started/interfaces/camera.md)）。

## 找不到 MINI PCIe 的 Wi-Fi 模组或 4G 模块 {#the-mini-pcie-wi-fi-card-or-4g-module-is-not-found}

MINI PCIe 插槽需要对应的镜像，并且只能工作在 PCIe 或 mSATA 其中一种模式（[设备树选项](./low-level-dev/device-tree-options.md#mini-pcie-4g-or-msata)）。M.2 E-KEY 的 Wi-Fi 模组所有镜像都支持。

## Android 把 NVMe 固态硬盘显示成 U 盘 {#android-shows-my-nvme-ssd-as-a-usb-drive}

Android 就是这样显示的（[NVMe](./getting-started/interfaces/nvme.md)）。

## RKDevTool 的分区列表里显示 RK3566 {#rkdevtool-shows-rk3566-in-the-partition-list}

LCKFB 说明这是工具的显示 bug，不影响使用（[安装系统](./getting-started/install-system.md#flash-partition-images)）。

## CAN 不工作 {#can-does-not-work}

CAN1_RX 和音频输出控制脚复用。要在设备树里打开 CAN，并把 AUTO/MAN 跳线帽接到 AUTO（[CAN 与音频](./low-level-dev/device-tree-options.md#can-and-audio)）。

## 0+0 版本带什么？ {#what-comes-with-the-00-variant}

不带 LPDDR5，也不带 eMMC。LCKFB 销售这个版本时不提供技术支持、售后和退换货（[购买](./where-to-buy.md#the-00-variant)）。

## 能跑 Armbian 吗？ {#does-armbian-run-on-it}

能，[安装方法和哪些能用](./armbian/index.md)。

## 能跑 Windows 吗？ {#does-windows-run-on-it}

能，ARM64 版 Windows 11，见[哪些能用、怎么安装](./other-systems/windows.md)。
