---
title: TaishanPi 4M 的 Loader 和 MaskROM 模式
sidebar_label: Loader 和 MaskROM 模式
description: 让 JLCLab TaishanPi 4M 进入 Rockchip 的 Loader 或 MaskROM 模式以便烧录。
---

# Loader 和 MaskROM 模式 {#loader-and-maskrom-mode}

**适用于：** 开发板本身，LCKFB 的烧录工具会用到。**来源：** LCKFB wiki
[成品镜像烧录](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/img-download/finished-image.html)。

RKDevTool 在 Rockchip 的 Loader 模式下给 JLCLab TaishanPi 4M 烧录镜像。进入方法：

1. 给开发板供电，用数据线把标有 OTG 的 USB-C 口接到电脑。
2. 按住 REC 键不放。
3. 按一下 RST（复位）键。
4. 约两秒后松开 REC。

RKDevTool 随后会显示发现一个 Loader 模式的设备。

REC 按得太久，开发板会进入 MaskROM 模式。LCKFB 说明这没有影响，一般在 MaskROM 模式下也能直接烧录镜像。

板上还有一个 MSK 键。
TODO(source needed)：MSK 键的用法。
