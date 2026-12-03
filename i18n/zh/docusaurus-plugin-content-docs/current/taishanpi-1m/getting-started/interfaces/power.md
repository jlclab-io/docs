---
title: TaishanPi 1M 供电
sidebar_label: 供电
description: 通过 USB-C 或 12 V 外接电源座给 JLCLab TaishanPi 1M 供电，以及使用注意事项。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# 供电 {#power-input}

**适用于：** 任意系统 · **来源：** [LCKFB wiki：Buildroot系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html)，[LCKFB wiki：Android系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="front" n={[3, 4]} label="电源输入" />

JLCLab TaishanPi 1M 可以通过 USB-C 口或外接电源座供电。

:::warning
USB-C 接电脑时，不要同时接外接电源座。板上虽有保护电路，LCKFB 仍不建议这样做，以免损坏电脑。
:::

## USB-C {#usb-c}

USB-C 同时负责供电和 USB 数据（烧录、ADB）。板上资源用多了，电脑 USB 口往往供电不足；如果板子反复进不了系统，改用 USB-C 电源适配器。驱动 eDP 屏幕需要外接电源座，不能只用 USB-C。

## 外接电源 {#external-power}

- 外接电源通过 GH1.25 2P 座子接入，同时引出 2.54 mm 焊盘。注意正负极不要接反。
- 使用 12 V 适配器。
- eDP 屏幕背光电源直接取自这个座子。LCKFB 的 eDP 屏幕背光支持 7 V 到 21 V，板上外接电源转 5 V 电路支持 5 V 到 18 V 输入，所以 LCKFB 选了 12 V。使用其他 eDP 屏幕时按屏幕厂商的供电要求调整，并保证在 5 V 到 18 V 以及屏幕允许的范围内。见 [eDP](./edp.md)。

## 启动指示 {#boot-indication}

硬件正常时，上电后电源指示灯亮，接着 USB 旁边的工作指示灯交替变色闪烁。接了屏幕时，启动过程中显示 LCKFB logo。

![上电后的 TaishanPi 1M：电源灯和工作灯亮起](/img/taishanpi-1m/interfaces/power-on-leds.webp)

## 注意事项 {#handling-precautions}

- 插拔连接器前先断电。
- 拿板子时尽量捏板边，降低静电损坏器件的风险。
- 插拔连接器时先对准。GH1.25 座子带锁扣，需按下卡扣再拔，不要拽线。
- Micro HDMI 口和配送的转接板很脆弱，不要用力，以免焊盘被扯掉。
- 高负载时 RK3566 温度明显升高，注意通风，必要时加散热片或风扇。
- 包装盒是铁盒，虽然有海绵内衬仍可能导电，不要把板子放在盒里上电。
