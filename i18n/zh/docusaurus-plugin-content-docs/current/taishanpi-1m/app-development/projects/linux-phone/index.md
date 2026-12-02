---
title: Linux 小手机项目
sidebar_label: Linux 小手机项目
description: 基于 TaishanPi 1M 制作一台简易智能小手机的训练营项目，从编译环境搭建到屏幕、触摸、硬件和外壳。
---

# Linux 小手机项目 {#linux-phone-project}

适用于：LCKFB Linux 与 Android SDK。来源：LCKFB wiki [【胖妞手机】实战项目资料](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/)。

本项目在 LCKFB wiki 上叫“胖妞手机”，目标是用 JLCLab TaishanPi 1M 做一台简易智能小手机。项目面向新手，涵盖 Linux 开发入门的必备内容：常用命令、SDK 编译、设备树驱动、eDP 与 MIPI 屏幕调试、字符驱动、硬件电路设计和外壳设计。掌握这些后，带屏幕、带 GPIO 的简单小制作都不在话下。

![基于 TaishanPi 1M 的两台成品，横屏和竖屏](/img/taishanpi-1m/projects/linux-phone/phone-project-2.webp)

训练营开营视频（Bilibili）：[【免费学训练营开营直播回放】立创·泰山派RK3566 Linux开发板](https://www.bilibili.com/video/BV1gF4m1u7n3/)。

## 目录 {#contents}

1. [编译环境搭建](./environment-setup.md)
2. [SDK 编译](./sdk-build.md)
3. [Linux 与 Git 常用命令](./linux-commands.md)
4. [Linux 设备树](./device-tree/index.md)：[基础](./device-tree/index.md)、[语法](./device-tree/syntax.md)
5. [屏幕选型与调试](./screen-bring-up/index.md)：[eDP](./screen-bring-up/edp.md)、[MIPI DSI](./screen-bring-up/mipi.md)、[MIPI 实例](./screen-bring-up/mipi-panel-example.md)
6. [触摸驱动](./touch-driver/index.md)：[模拟触摸驱动](./touch-driver/write-a-driver.md)、[GT9271 驱动](./touch-driver/gt9271-driver.md)
7. [手机综合项目](./phone-project/index.md)：[驱动](./phone-project/drivers.md)、[触摸与开机 logo](./phone-project/touch.md)、[Android 定制](./phone-project/android.md)、[外壳与组装](./phone-project/enclosure.md)

## 系统框图 {#system-overview}

wiki 的系统框图包含以下部分：

| 部分 | 连接 |
|---|---|
| TaishanPi 1M 开发板 | 手机的核心 |
| CSI 摄像头 | MIPI，接开发板 |
| 2.4 GHz 天线 | 接开发板 |
| 供电模块 | 与开发板之间为电源连接；12 V 2 A 电源适配器通过电源线接到供电模块 |
| FPC 连接线 | 开发板与屏幕底板之间的 MIPI 和触摸（TP）信号 |
| 屏幕底板 | 连接屏幕、音频模块和电池 |
| DSI 屏幕 | MIPI 和触摸，接屏幕底板 |
| 音频模块 | GH1.25 接口，接屏幕底板 |
| 锂电池 | 电源，接屏幕底板 |
