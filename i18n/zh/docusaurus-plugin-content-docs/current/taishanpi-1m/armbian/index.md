---
title: TaishanPi 1M 上的 Armbian
sidebar_label: Armbian
description: JLCLab TaishanPi 1M 的 Armbian 内核、引导程序和公开测试情况。
---

import {ArmbianBoard, CompareWithOthers, DeviceTreeStatus} from '@site/src/components/Generated';

# TaishanPi 1M 上的 Armbian {#armbian-on-the-taishanpi-1m}

**适用于：** Armbian

Armbian 以社区支持板卡（community）的形式支持 JLCLab TaishanPi 1M。安装方法见[快速上手](../getting-started/quick-start.md)；
使用方法（首次登录、armbian-config、网络、SSH、更新）见[系统使用](/system-usage)。

<ArmbianBoard slug="lckfb-taishanpi" />

## Armbian 内核设备树状态 {#device-tree-status}

下表是对 Armbian 各内核为这块板提供的设备树做的静态分析：某项功能需要的节点是否已启用、
是否有内核自带的驱动。这不是实机测试结果。

<DeviceTreeStatus slug="lckfb-taishanpi" />

<CompareWithOthers slug="lckfb-taishanpi" />

NPU：在 vendor 内核上通过 Rockchip 的 RKNPU 驱动可用；vendor 设备树用的是另一个节点描述它，
所以上表显示不出来。主线（current、edge）不支持 RK3566 的 NPU。

## 硬件实测 {#test-status}

这块板的启动测试记录在 Armbian 的 pull request
[#6767](https://github.com/armbian/build/pull/6767)、
[#8428](https://github.com/armbian/build/pull/8428) 和
[#11066](https://github.com/armbian/build/pull/11066) 里。

Armbian 的 U-Boot 把 NPU 供电（RK809 BUCK4）提高到 900 mV。停在 0.5 V 时，vendor 内核给 NPU 上电会崩溃。

测过某项功能？欢迎把结果发到 [Armbian 论坛](https://forum.armbian.com/)，或在
[本站提 issue](https://github.com/jlclab-io/docs/issues/new/choose)。

## 使用 NPU {#using-the-npu}

RK3566 的 NPU 只能在 vendor 内核上使用。见[使用 NPU](../app-development/npu.md)。

## 已知限制 {#known-limits}

暂无公开资料。TODO(source needed)：current 和 edge 内核下的已知问题。
