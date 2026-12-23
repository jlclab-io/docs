---
title: 在 TaishanPi 3M 上使用 NPU
sidebar_label: 使用 NPU
description: 在 Armbian 下使用 JLCLab TaishanPi 3M 的 RK3576 NPU：edge 内核用 charsiu，vendor 内核用 Rockchip 的 RKNN 和 RKLLM。
---

import {BranchKernel, CharsiuSpeed, LatestRelease} from '@site/src/components/Generated';

# 在 TaishanPi 3M 上使用 NPU {#using-the-npu-on-the-taishanpi-3m}

**适用于：** Armbian（vendor 和 edge 内核）；原厂镜像见 [AI 模型](./ai/index.md)

JLCLab TaishanPi 3M 的 RK3576 NPU 在两种 Armbian 内核上走不同的软件栈：

| 内核 | 软件栈 | 安装什么 |
|---|---|---|
| edge（主线 <BranchKernel slug="lckfb-taishanpi-3m" branch="edge" />） | charsiu，基于主线 `rocket` 驱动 | `sudo apt install charsiu` |
| vendor（Rockchip <BranchKernel slug="lckfb-taishanpi-3m" branch="vendor" />） | Rockchip RKNPU 驱动 + RKNN、RKLLM | Rockchip 仓库里的 `librknnrt.so`、`librkllmrt.so` |

[设备树状态](../armbian/index.md#device-tree-status)显示 edge 内核里 NPU 为"已描述"。

## 主线内核（edge）：charsiu {#mainline-kernel-edge-charsiu}

[charsiu](https://github.com/gahingwoo/charsiu) 是面向 RK3576 NPU 的开源大模型推理运行时，
运行在主线内核上，通过主线的 `rocket` 驱动使用 NPU，执行路径里没有厂商库。最新版本：
<LatestRelease repo="charsiu" />。

### 准备 {#what-you-need}

- 使用 **edge** 内核的 Armbian。charsiu 需要 `rocket` 驱动支持 RK3576，
  Armbian 的 edge 内核带有这部分支持。可以用 `armbian-config` 切换内核
  （见[内核和 overlay](../../system-usage/kernels.md)）。
- 当前用户在 `render` 组里。
- gguf 格式的模型：llama、qwen2、qwen3、gemma3、gemma4 或 phi3。`charsiu pull` 可以下载。

### 安装和运行 {#install-and-run}

charsiu 已经在 Armbian 软件源里：

```bash
sudo apt update && sudo apt install charsiu
sudo usermod -aG render $USER   # 然后注销，重新登录
charsiu pull
charsiu "The capital of France is"
```

单独运行 `charsiu` 进入对话（新板子上会先走引导设置），`charsiu serve` 启动兼容 OpenAI 和
Anthropic 的接口，`charsiu doctor` 检查环境。设置 `CHARSIU_NPU=0` 则只用 CPU。

### 速度 {#speed}

token 可以理解成一个词或词的一部分。下面是 charsiu 的 README 里 TaishanPi 3M 上的数据，和 CPU 上的 llama.cpp 对比：

<CharsiuSpeed against="llamaCpp" />

在另一块 RK3576 板子上和 Rockchip 自己的 rkllm 对比：

<CharsiuSpeed against="vendor" />

### 聊天窗口 {#chat-window}

[Charsiu Desktop](https://github.com/gahingwoo/charsiu-desktop) 是 charsiu 的聊天应用，
最新版本 <LatestRelease repo="charsiu-desktop" />。在 Armbian 上先装好 charsiu，再安装发布页里的
`.deb` 或 AppImage：

```bash
sudo apt install ./charsiu-desktop_<版本>_arm64.deb
```

模型第一次启动大约要一分钟，charsiu 会先写好权重缓存。

## vendor 内核：Rockchip RKNN / RKLLM {#vendor-kernel-rockchip-rknn--rkllm}

vendor 内核上，NPU 由 Rockchip 的 RKNPU 驱动管理。模型需要在 PC 上转换：视觉等模型用
[RKNN-Toolkit2](https://github.com/airockchip/rknn-toolkit2)，大模型用
[RKLLM-Toolkit](https://github.com/airockchip/rknn-llm)。两者都把 RK3576 列为支持平台，
转换方法见这两个仓库里的 Rockchip 文档。

TODO(source needed)：Armbian 的 TaishanPi 3M vendor 镜像是否加载 RKNPU 驱动（[测试情况](../armbian/index.md#what-works)）。

1. **检查驱动。** Rockchip 快速入门文档用下面的命令查询驱动版本：

   ```bash
   dmesg | grep -i rknpu
   ```

2. **安装运行时。** 把 rknn-toolkit2 里 `rknpu2/runtime/Linux/librknn_api/aarch64/` 下的
   `librknnrt.so` 拷到板子的 `/usr/lib`。大模型用的 `librkllmrt.so` 在 rknn-llm 的
   `rkllm-runtime/Linux/librkllm_api/aarch64/`。
3. **运行示例。** rknn-toolkit2 有 `rknpu2/examples/rknn_mobilenet_demo`（在 PC 上用 aarch64
   交叉编译器编译，再拷到板子上）；rknn-llm 有 `examples/rkllm_api_demo`。

LCKFB wiki 上有这套软件栈的 RK3576 教程，已迁移到本站的 [AI 模型](./ai/index.md)（例如 [RKLLM 快速上手](./ai/rkllm-quick-start.md)）。这些教程针对 LCKFB 自己的镜像。

## Windows {#windows}

Windows on Arm 下由 [woa-rockchip-npu](https://github.com/gahingwoo/woa-rockchip-npu) 驱动 NPU，
它也能运行 charsiu（见[安装 Windows](../other-systems/windows.md)）。
