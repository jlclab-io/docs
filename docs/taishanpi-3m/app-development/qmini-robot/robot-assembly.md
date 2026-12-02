---
title: Qmini robot assembly
sidebar_label: Robot assembly
description: Assembly notes, motor and step-down module wiring to the TaishanPi 3M, and corrections to the official Qmini BOM.
---

# Qmini robot assembly

**Applies to:** LCKFB vendor image (Debian 12). Not tested on Armbian. Source: [LCKFB wiki: Robot assembly](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/robot-assembly.html)

This page covers the assembly of the [Qmini robot](index.md) with a JLCLab
TaishanPi 3M as its controller.

## Notes

Unitree's official documentation describes the assembly of the 3D-printed
parts in detail: [Qmini DIY guide](https://github.com/unitreerobotics/Qmini/blob/main/Qmini_DIY.pdf).

Points to watch during assembly:

1. **Quality of the 3D-printed parts**: use a good 3D printer and material so
   that the parts are accurate and strong. The
   [JLC 3D printing service](https://www.jlc-3dp.cn/) is recommended, or print
   the parts yourself with a good printer and material.
2. **Motor mounting**: align the motor shaft with the connecting part to avoid
   vibration and noise during operation. Fix the motor with suitable tools so
   that it is mounted firmly.
3. **Electrical connections**: make sure the connections between the motors
   and the other electronics are correct and firm. Use suitable connectors and
   insulation to avoid short circuits and poor contacts.

## Wiring the motors and the USB to 4-channel RS-485 module

The USB to 4-channel RS-485 module plugs into a USB port of the
TaishanPi 3M. Each of its channels CH1 to CH4 drives one motor chain, as
listed in [Motor IDs](motor-id-change.md#motor-ids).

Image sources: [https://docs.tonylabs.com/robotics/qmini](https://docs.tonylabs.com/robotics/qmini)
and [https://my.feishu.cn/wiki/D0Khwqz3vi5j2LkJidkcIteZnjC](https://my.feishu.cn/wiki/D0Khwqz3vi5j2LkJidkcIteZnjC).

![Motor IDs of the Qmini robot by chain, and channels CH1 to CH4 of the USB to 4-channel RS-485 module](/img/taishanpi-3m/projects/qmini-motor-ids.webp)

## Wiring the step-down module

The step-down module lowers the `24V` battery voltage to `5V` for the
TaishanPi 3M. Its input is connected to the battery, and its 5 V output and
GND go to a 5 V pin and a GND pin of the
[40-pin header](../../hardware/index.md#40-pin-header).

## Corrections to the official BOM

Some items in the official bill of materials (BOM) are missing or
incomplete. Source: [https://my.feishu.cn/wiki/D0Khwqz3vi5j2LkJidkcIteZnjC](https://my.feishu.cn/wiki/D0Khwqz3vi5j2LkJidkcIteZnjC)

### IMU model

The `IMU` model in the official manual is wrong. Use the `N100` instead:
[purchase link](https://detail.tmall.com/item.htm?id=671044026458&skuId=6024130236899).

### Number of flat needle roller bearings

`4` per robot: [purchase link](https://detail.tmall.com/item.htm?id=895315998009&skuId=5914786691904).
The listing shown on the wiki is the `AXK0619+2AS` size.

### Bearing description

The official description is wrong. The bearing is a plain bearing (inner
diameter `6mm`, outer diameter `22mm`, thickness `7mm`), not a flat needle
roller bearing.

Next: [Bluetooth gamepad](bt-controller.md).
