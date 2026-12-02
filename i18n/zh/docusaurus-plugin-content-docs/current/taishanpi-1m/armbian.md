---
title: TaishanPi 1M 上的 Armbian
sidebar_label: Armbian
description: JLCLab TaishanPi 1M 的 Armbian 内核、引导程序和公开测试情况。
---

import {ArmbianBoard, DeviceTreeStatus} from '@site/src/components/Generated';

# TaishanPi 1M 上的 Armbian {#armbian-on-the-taishanpi-1m}

自 2024 年 6 月起，Armbian 以社区支持板卡（community）的形式支持 JLCLab TaishanPi 1M。

<ArmbianBoard slug="lckfb-taishanpi" />

## Armbian 内核设备树状态 {#device-tree-status}

下表是对 Armbian 各内核为这块板提供的设备树做的静态分析：某项功能需要的节点是否已启用、
是否有内核自带的驱动。这不是实机测试结果。

<DeviceTreeStatus slug="lckfb-taishanpi" />

## 实机测试 {#test-status}

公开的 Armbian pull request 中报告过的实机测试：

| 测试 | vendor | current | edge |
|---|---|---|---|
| 镜像能构建并启动 | 是（[#6767](https://github.com/armbian/build/pull/6767)、[#11066](https://github.com/armbian/build/pull/11066)） | 是（[#8428](https://github.com/armbian/build/pull/8428)） | 是（[#8428](https://github.com/armbian/build/pull/8428)） |

#11066 在 U-Boot 里把 NPU 供电（RK809 BUCK4）设为 900 mV：之前这路电压停在 0.5 V，
vendor 内核给 NPU 上电时会崩溃；改完后板子能正常启动。

测过某项功能？欢迎把结果发到 [Armbian 论坛](https://forum.armbian.com/)，或在
[本站提 issue](https://github.com/jlclab-io/docs/issues/new/choose)。

## 已知限制 {#known-limits}

暂无公开资料。TODO(source needed)：current 和 edge 内核下的已知问题。
