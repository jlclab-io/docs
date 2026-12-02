---
title: TaishanPi 1M 快速上手
sidebar_label: 快速上手
description: 把 Armbian 写进 microSD 卡，启动 JLCLab TaishanPi 1M。
---

# TaishanPi 1M 快速上手 {#getting-started-with-the-taishanpi-1m}

适用于：Armbian。LCKFB 官方镜像（Buildroot、Ubuntu、Debian、Android）见[安装系统](./install-system.md)。

本页带你在 JLCLab TaishanPi 1M 上跑起 Armbian。

## 准备 {#what-you-need}

- 板子。
- USB-C 电源，5 V 3 A。
- microSD 卡和读卡器。
- 带 HDMI 输入的屏幕，以及 micro HDMI 线或转接头。
- USB 键盘。板子本身没有网口，以太网需要在 39-pin 接口上接扩展板。
- 可选：3.3 V USB 转串口模块，用于[串口调试](./interfaces/debug-uart.md)（1500000 波特率，8N1）。

## 下载镜像 {#get-the-image}

到 [armbian.com/lckfb-taishanpi](https://www.armbian.com/lckfb-taishanpi/) 下载这块板的 Armbian。
Armbian 里它的板卡 ID 仍是 `lckfb-taishanpi`。构建了三个内核分支：vendor、current 和 edge
（[测试情况](../armbian/index.md)）。

## 把镜像写进 microSD 卡 {#write-the-image-to-a-microsd-card}

1. 安装 [balenaEtcher](https://etcher.balena.io/)，或使用其他任意镜像写入工具。
2. 选择下载好的镜像文件。
3. 选择 microSD 卡，开始写入。

## 首次开机 {#first-boot}

1. 把卡插进 microSD 卡槽。
2. 接好屏幕和键盘，最后接电源。
3. Armbian 第一次启动会让你设置 root 密码、创建用户并选择时区
   （见[首次启动和登录](../../system-usage/first-boot.md)）。

:::note 带 eMMC 的版本
LCKFB 的资料只说明了不带 eMMC 的版本可以从 microSD 卡启动。
TODO(source needed)：eMMC 上有系统时能否从卡启动，以及如何把 Armbian 装进 eMMC。
:::

## 接下来 {#next}

- [TaishanPi 1M 上的 Armbian](../armbian/index.md)。
- [系统使用](/system-usage)：armbian-config、网络、SSH、更新和内核。
- [硬件资料](../hardware/index.md)：40-pin 排针。
- [常见问题](../faq.md)。

## LCKFB wiki 的学习路线 {#learning-path-from-the-lckfb-wiki}

LCKFB 自己的快速入门（[wiki](https://wiki.lckfb.com/zh-hans/tspi-rk3566/quick-start/)）是一个项目：
[Linux 小手机项目](../app-development/projects/linux-phone/index.md)，围绕这块板做一台小手机。
它基于官方 SDK，内容包括编译环境搭建、SDK 编译、Linux 常用命令、设备树、eDP 和 MIPI 屏幕、
触摸驱动，以及手机整机。
