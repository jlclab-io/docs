---
title: TaishanPi 1M 上的 Armbian
sidebar_label: Armbian
description: JLCLab TaishanPi 1M 的 Armbian 内核、引导程序和公开测试情况。
---

import {ArmbianBoard} from '@site/src/components/Generated';

# TaishanPi 1M 上的 Armbian {#armbian-on-the-taishanpi-1m}

自 2024 年 6 月起，Armbian 以社区支持板卡（community）的形式支持 JLCLab TaishanPi 1M。

<ArmbianBoard slug="lckfb-taishanpi" />

## 测试情况 {#test-status}

这里只计入 Armbian pull request 里公开的结果，没有公开依据的一律记为"未测试"。

| 功能 | vendor | current | edge |
|---|---|---|---|
| 镜像能构建并启动 | 可用（[#6767](https://github.com/armbian/build/pull/6767)、[#11066](https://github.com/armbian/build/pull/11066)） | 可用（[#8428](https://github.com/armbian/build/pull/8428)） | 可用（[#8428](https://github.com/armbian/build/pull/8428)） |
| HDMI | 未测试 | 未测试 | 未测试 |
| eDP、MIPI DSI、触摸 | 未测试 | 未测试 | 未测试 |
| microSD、eMMC | 未测试 | 未测试 | 未测试 |
| USB | 未测试 | 未测试 | 未测试 |
| Wi-Fi、蓝牙 | 未测试 | 未测试 | 未测试 |
| 音频 | 未测试 | 未测试 | 未测试 |
| GPU | 未测试 | 未测试 | 未测试 |
| NPU | 未测试 | 未测试 | 未测试 |
| MIPI 摄像头 | 未测试 | 未测试 | 未测试 |
| 39-pin 扩展（以太网、USB 3.0、SATA） | 未测试 | 未测试 | 未测试 |
| 40-pin 排针 | 未测试 | 未测试 | 未测试 |

#8428 说明 current 和 edge 镜像能编译并启动。#11066 在 U-Boot 里把 NPU 供电（RK809 BUCK4）设为
900 mV：之前这路电压停在 0.5 V，vendor 内核给 NPU 上电时会崩溃；改完后板子能正常启动。

测过某项功能？欢迎把结果发到 [Armbian 论坛](https://forum.armbian.com/)，或在
[本站提 issue](https://github.com/jlclab-io/docs/issues/new/choose)。

## 已知限制 {#known-limits}

暂无公开资料。TODO(source needed)：current 和 edge 内核下的已知问题。
