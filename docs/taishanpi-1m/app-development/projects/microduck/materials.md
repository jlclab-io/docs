---
title: MicroDuck bill of materials
sidebar_label: Bill of materials
description: Parts, tools and printed structure files needed to build the MicroDuck robot with a TaishanPi 1M.
---

# MicroDuck bill of materials

Applies to: the MicroDuck robot hardware. From the LCKFB wiki: [Bill of materials](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/material-purchase.html).

Parts for the MicroDuck robot built on the JLCLab TaishanPi 1M. Shopping links are the ones the LCKFB wiki gives.

## Purchase list

| Part | Quantity | Where to buy | Notes |
|---|---|---|---|
| TaishanPi 1M controller board (2 GB RAM + 16 GB eMMC) | 1 | [TaishanPi 1M 2+16G](https://lckfb.com/project/detail/lckfb-tspi-rk3566-2g-16g-ie) | Must be 2+16G or larger, otherwise flashing the image later fails. Connecting the board to the expansion board needs one audio cable, for the audio connector of the expansion board; this cable ships with the board. |
| HD-1910-C001 servo | 15 | [Feetech HD-1910-C001 servo](https://item.taobao.com/item.htm?id=1093816590679), alternative: [Feetech HD-1910-C001 servo](https://item.taobao.com/item.htm?id=1085270601844&skuId=6306141286250) | Each servo comes with its own cable. |
| TaishanPi 1M expansion board | 1 | [Micro biped robot, EasyDuck (OSHWHub project)](https://oshwhub.com/li-chuang-kai-fa-ban/project_xyaqiktm) | Order the PCB yourself from the project files. Fan mounting: [R3080, black, 50 pcs](https://detail.tmall.com/item.htm?id=779643857622). Fan: [30 x 30 x 7 mm, 5 V](https://detail.tmall.com/item.htm?id=773958169153). The expansion board is fixed to the TaishanPi 1M with M3 x 10+6 brass standoffs. |
| 7.4 V battery, 5C output, XH2.54 connector | 1 | [7.4 V 3400 mAh, DC + XH2.54, with charger](https://item.taobao.com/item.htm?id=733234510026) | A battery without the DC charging jack also works. It must be at least 2500 mAh, 7.4 V, 5 A output, with an XH2.54 connector. |
| Full set of structural parts | 1 set | [Full structural kit (shell, screws, bearings)](https://item.taobao.com/item.htm?id=1085270601844) | The feet must be non-slip and made of TPU. |

![MicroDuck expansion board for the TaishanPi 1M, with connectors for power, servos, fan, microphone and speaker](/img/taishanpi-1m/projects/microduck/materials-1.webp)

## Tools and consumables

- Phillips screwdriver, for the shell screws.
- M3 brass standoffs, to fix the expansion board to the TaishanPi 1M (M3 x 10+6).
- Double-sided tape, to fix the mouth of the shell.
- Cable ties are recommended, to tidy the loose wires.

## Printed structure

The official XgoDuck structure files are at [github.com/LuwuDynamics/xgoduck_hardware](https://github.com/LuwuDynamics/xgoduck_hardware).

If GitHub cannot be reached, LCKFB also shares the files on Baidu Netdisk: folder 【机器鸭】结构件, [https://pan.baidu.com/s/1Fbb6j9sK2B2b98iA9g3L3g](https://pan.baidu.com/s/1Fbb6j9sK2B2b98iA9g3L3g), extraction code `LCKF`.

The file names carry assembly information:

| File name pattern | Meaning | Example |
|---|---|---|
| `2x_` | Print two copies | `2x_shank.stl` |
| `4x_` | Print four copies | `4x_tire.STL`, `4x_tire_axis.STL` |
| `left_` / `right_` | Separate files for the left and right side | `left_foot.stl`, `right_foot.stl` |
| `tpu` | Flexible part (print in TPU) | `2x_foot_bottom_tpu.stl`, `mouth_up_tpu.stl` |

## Assembly hardware

| No. | Part | Quantity |
|---|---|---|
| 1 | M2 x 6 countersunk flat-tip self-tapping screw | 200 |
| 2 | M2.3 x 8 pan-head flat-tip self-tapping screw | 6 |
| 3 | M3 x 16 pan-head machine screw | 4 |
| 4 | Bearing, 10 x 15 x 3 mm | 10 |
| 5 | Bearing, 16 x 22 x 4 mm | 11 |

:::note
The [assembly steps](./assembly.md) also call for M2.3 x 4 self-tapping screws (step 13) and M3 x 8 machine screws (step 22), which are not in this list. The LCKFB wiki does not explain the difference; check the kit contents before you start.
:::
