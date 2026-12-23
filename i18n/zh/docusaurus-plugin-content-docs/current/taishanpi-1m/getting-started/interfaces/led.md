---
title: TaishanPi 1M RGB 灯
sidebar_label: RGB 灯
description: 在原厂 Buildroot 和 Android 镜像上通过 sysfs 控制 JLCLab TaishanPi 1M 的 RGB 灯。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# RGB 灯 {#rgb-led}

**适用于：** 原厂 Buildroot 和 Android 镜像；Armbian 见[实测结果](../../armbian/index.md#test-status) · **来源：** [LCKFB wiki：Buildroot系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html)，[LCKFB wiki：Android系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="front" n={17} label="RGB 三色灯" />

JLCLab TaishanPi 1M 有一颗 [RGB 三色灯](https://item.szlcsc.com/347869.html)（上图 17 号），上电一会儿后开始闪烁，表示系统已正常运行。每种颜色是一个 LED 节点：`rgb-led-b`（蓝）、`rgb-led-g`（绿）、`rgb-led-r`（红）。

![RGB 三色灯（箭头处）](/img/taishanpi-1m/interfaces/led-location.webp)

各节点的属性：

- `brightness`：亮度，取值 0 到 `max_brightness`。
- `max_brightness`：最大亮度值。
- `trigger`：触发方式。常用值：`none`（灭）、`default-on`（常亮）、`heartbeat`（心跳闪烁）、`timer`（定时闪烁）。读取该文件会列出所有触发方式，方括号内是当前值。

向各颜色的 `trigger` 文件写入触发方式：

```
echo "none" > /sys/class/leds/rgb-led-b/trigger
echo "none" > /sys/class/leds/rgb-led-g/trigger
echo "none" > /sys/class/leds/rgb-led-r/trigger
```

把 `none` 换成 `default-on`、`heartbeat` 或 `timer` 即为其他模式。

## Buildroot {#buildroot}

```
root@RK356X:/# ls /sys/class/leds/
mmc0::  rgb-led-b  rgb-led-g  rgb-led-r
```

```
root@RK356X:/# ls /sys/class/leds/rgb-led-b
brightness  delay_on  max_brightness  subsystem  uevent
delay_off   device    power           trigger
```

```
root@RK356X:/#  cat /sys/class/leds/rgb-led-b/trigger
none rfkill-any rfkill-none kbd-scrolllock kbd-numlock kbd-capslock kbd-kanalock kbd-shiftlock kbd-altgrlock kbd-ctrllock kbd-altloc
k kbd-shiftllock kbd-shiftrlock kbd-ctrlllock kbd-ctrlrlock mmc2 mmc0 [timer] rfkill0 mmc1 rfkill1 rfkill2
```

`rfkill-any`、`rfkill-none` 跟随 RFKill 状态（Wi-Fi 或蓝牙开关），`mmc0` 到 `mmc2` 跟随对应 MMC 设备的读写，`rfkill0` 到 `rfkill2` 跟随单个 RFKill 设备。

## Android {#android}

在 `adb shell` 中运行（见 [ADB](../../app-development/adb.md)）。Android 多一个 `invert` 属性：0 为正常，1 为反转。

```
rk3566_tspi:/ # ls /sys/class/leds/
mmc2::  rgb-led-b  rgb-led-g  rgb-led-r
```

```
  rk3566_tspi:/ # ls /sys/class/leds/rgb-led-b
  brightness  device  invert  max_brightness  power  subsystem  trigger  uevent
```

```
130|rk3566_tspi:/ # cat /sys/class/leds/rgb-led-b/trigger
[none] rfkill-any rfkill-none test_ac-online test_battery-charging-or-full test_battery-charging test_battery-full test_bat
tery-charging-blink-full-solid test_usb-online mmc0 mmc1 mmc2 timer heartbeat backlight default-on rfkill0 rfkill1 rfkill2
```

- `test_ac-online`、`test_battery-charging-or-full`、`test_battery-charging`、`test_battery-full`、`test_battery-charging-blink-full-solid`、`test_usb-online`：跟随电源状态。
- `backlight`：跟随显示屏背光。

全灭、常亮、心跳、定时闪烁：

```
rk3566_tspi:/ # echo "none" > /sys/class/leds/rgb-led-b/trigger
rk3566_tspi:/ # echo "none" > /sys/class/leds/rgb-led-g/trigger
rk3566_tspi:/ # echo "none" > /sys/class/leds/rgb-led-r/trigger
```

```
rk3566_tspi:/ # echo "default-on" > /sys/class/leds/rgb-led-b/trigger
rk3566_tspi:/ # echo "default-on" > /sys/class/leds/rgb-led-g/trigger
rk3566_tspi:/ # echo "default-on" > /sys/class/leds/rgb-led-r/trigger
```

```
rk3566_tspi:/ # echo "heartbeat" > /sys/class/leds/rgb-led-b/trigger
rk3566_tspi:/ # echo "heartbeat" > /sys/class/leds/rgb-led-g/trigger
rk3566_tspi:/ # echo "heartbeat" > /sys/class/leds/rgb-led-r/trigger
```

```
rk3566_tspi:/ # echo "timer" > /sys/class/leds/rgb-led-b/trigger
rk3566_tspi:/ # echo "timer" > /sys/class/leds/rgb-led-g/trigger
rk3566_tspi:/ # echo "timer" > /sys/class/leds/rgb-led-r/trigger
```
