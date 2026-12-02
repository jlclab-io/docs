---
title: TaishanPi 1M 常见问题
sidebar_label: 常见问题
description: JLCLab TaishanPi 1M 的常见问题。
---

# TaishanPi 1M 常见问题 {#taishanpi-1m-faq}

## 网口在哪？ {#where-is-the-ethernet-port}

JLCLab TaishanPi 1M 板上没有网口。以太网、USB 3.0 和 SATA 都从背面的 39-pin 接口引出，
需要接扩展板（见[接口](./index.md#interfaces)）。

## 排针能接 5 V 信号吗？ {#are-the-header-pins-5-v-tolerant}

不能。LCKFB 提醒 GPIO 输入最高只能 3 V。见[引脚定义](./hardware.md#40-pin-header)。

## 串口参数 {#serial-console-settings}

1500000 波特率，8N1（见[硬件资料](./hardware.md#serial-console)）。

## 板子起不来了怎么救 {#recovering-a-board-that-no-longer-boots}

用 MaskROM 模式：短接 micro HDMI 接口旁的两个触点，同时接上电源
（见[启动模式](./hardware.md#boot-modes-and-recovery)）。

## 开源的 PCB 工程无法保存 {#the-open-source-pcb-project-cannot-be-saved}

LCKFB 发布的工程是锁定的。"另存为"到自己的工程文件夹，再编辑这份副本。

## Armbian 支持某某功能吗？ {#does-armbian-support-feature-x}

[设备树状态](./armbian.md#device-tree-status)列出了 Armbian 各内核启用了哪些功能、是否有驱动，
这是静态分析，不是测试。公开 Armbian pull request 里的实机测试见[实机测试](./armbian.md#test-status)。
