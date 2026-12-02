---
title: TaishanPi 1M 上的 Armbian
sidebar_label: Armbian
description: JLCLab TaishanPi 1M 的 Armbian 内核、引导程序和公开测试情况。
---

import {ArmbianBoard, CompareWithOthers, DeviceTreeStatus} from '@site/src/components/Generated';

# TaishanPi 1M 上的 Armbian {#armbian-on-the-taishanpi-1m}

自 2024 年 6 月起，Armbian 以社区支持板卡（community）的形式支持 JLCLab TaishanPi 1M。

<ArmbianBoard slug="lckfb-taishanpi" />

## Armbian 内核设备树状态 {#device-tree-status}

下表是对 Armbian 各内核为这块板提供的设备树做的静态分析：某项功能需要的节点是否已启用、
是否有内核自带的驱动。这不是实机测试结果。

<DeviceTreeStatus slug="lckfb-taishanpi" />

<CompareWithOthers slug="lckfb-taishanpi" />

NPU：在 vendor 内核上通过 Rockchip 的 RKNPU 驱动可用；vendor 设备树用的是另一个节点描述它，
所以上表显示不出来。主线（current、edge）不支持 RK3566 的 NPU。

## 硬件实测 {#test-status}

公开报告给 Armbian 的硬件实测：

| 测试 | vendor | current | edge |
|---|---|---|---|
| 镜像能构建并启动 | 是 | 是 | 是 |

Armbian 的 U-Boot 把 NPU 供电（RK809 BUCK4）提高到 900 mV。停在 0.5 V 时，vendor 内核给 NPU 上电会崩溃。

测过某项功能？欢迎把结果发到 [Armbian 论坛](https://forum.armbian.com/)，或在
[本站提 issue](https://github.com/jlclab-io/docs/issues/new/choose)。

## 使用 NPU {#using-the-npu}

RK3566 的 NPU 只能在 **vendor** 内核上通过 Rockchip 的 RKNPU 驱动使用。主线内核（current、edge）
不支持 NPU，所以 TaishanPi 3M 上用的主线 NPU 运行时 charsiu 在这里不适用。

Rockchip 的 [RKNN-Toolkit2](https://github.com/airockchip/rknn-toolkit2) 把 RK3566/RK3568 系列列为支持平台。
Rockchip 的大模型运行时 [RKLLM](https://github.com/airockchip/rknn-llm) 没有列出 RK3566。

1. **检查驱动。** Rockchip 快速入门文档用下面的命令查询驱动版本：

   ```bash
   dmesg | grep -i rknpu
   ```

2. **安装运行时。** 把 rknn-toolkit2 里 `rknpu2/runtime/Linux/librknn_api/aarch64/` 下的
   `librknnrt.so` 拷到板子的 `/usr/lib`。
3. **运行示例。** rknn-toolkit2 的 `rknpu2/examples/rknn_mobilenet_demo`（目标平台 `RK3566_RK3568`），
   在 PC 上用 aarch64 交叉编译器编译后拷到板子上。

模型在 PC 上用 RKNN-Toolkit2 转换，见该仓库里的 Rockchip 文档。

## 已知限制 {#known-limits}

暂无公开资料。TODO(source needed)：current 和 edge 内核下的已知问题。
