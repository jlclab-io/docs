---
title: RGB LED on the TaishanPi 1M
sidebar_label: RGB LED
description: Control the RGB LED of the JLCLab TaishanPi 1M through sysfs on the vendor Buildroot and Android images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# RGB LED {#rgb-led}

**Applies to:** vendor Buildroot and Android images; for Armbian see its [test results](../../armbian/index.md#test-status) · **Source:** [LCKFB wiki: Buildroot system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html), [LCKFB wiki: Android system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="front" n={17} label="RGB LED" />

The JLCLab TaishanPi 1M has one [RGB LED](https://item.szlcsc.com/347869.html), number 17 in the figure above. It starts blinking shortly after power-on to show that the system is running. Each color is a separate LED node: `rgb-led-b` (blue), `rgb-led-g` (green), `rgb-led-r` (red).

![The RGB LED (arrow)](/img/taishanpi-1m/interfaces/led-location.webp)

The attributes of each node:

- `brightness`: LED brightness, from 0 to `max_brightness`.
- `max_brightness`: the highest brightness value.
- `trigger`: what drives the LED. Common values: `none` (off), `default-on` (on), `heartbeat` (heartbeat blink), `timer` (blink at an interval). Reading the file lists all triggers, with the active one in brackets.

Set a trigger for each color by writing to its `trigger` file:

```
echo "none" > /sys/class/leds/rgb-led-b/trigger
echo "none" > /sys/class/leds/rgb-led-g/trigger
echo "none" > /sys/class/leds/rgb-led-r/trigger
```

Replace `none` with `default-on`, `heartbeat` or `timer` for the other modes.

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

`rfkill-any` and `rfkill-none` follow RF kill state (Wi-Fi or Bluetooth on or off), `mmc0` to `mmc2` follow activity on that MMC device, and `rfkill0` to `rfkill2` follow one RF kill device.

## Android {#android}

Run the commands in `adb shell` (see [ADB](../../app-development/adb.md)). Android adds an `invert` attribute: 0 is normal, 1 inverts the LED.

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

- `test_ac-online`, `test_battery-charging-or-full`, `test_battery-charging`, `test_battery-full`, `test_battery-charging-blink-full-solid`, `test_usb-online`: follow the power supply state.
- `backlight`: follows the display backlight.

All LEDs off, on, heartbeat and timed blinking:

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
