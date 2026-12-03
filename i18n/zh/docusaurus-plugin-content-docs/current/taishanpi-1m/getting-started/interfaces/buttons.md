---
title: TaishanPi 1M 按键
sidebar_label: 按键
description: JLCLab TaishanPi 1M 的 PWR、RST、REC 三个按键。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# 按键 {#buttons}

**适用于：** 任意系统 · **来源：** [LCKFB wiki：Buildroot系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html)，[LCKFB wiki：Android系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="front" n={[11, 12, 13]} label="按键" />

JLCLab TaishanPi 1M 有三个按键，位置见[硬件信息](../../hardware/index.md)。

- **PWR**：电源键。
- **RST**：复位键，按下后硬件复位。
- **REC**：升级键（RECOVER），接到 SARADC_VIN0 检测口（10 位分辨率）。

![按键：1 PWR，2 RST，3 REC](/img/taishanpi-1m/interfaces/buttons.webp)

按住 REC，再按下并松开 RST，即进入 Loader 烧写模式。见[安装系统](../install-system.md)。
