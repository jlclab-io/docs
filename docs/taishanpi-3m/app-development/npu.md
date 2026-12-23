---
title: Using the NPU on the TaishanPi 3M
sidebar_label: Using the NPU
description: Run models on the RK3576 NPU of the JLCLab TaishanPi 3M under Armbian, with charsiu on the edge kernel or Rockchip's RKNN and RKLLM on the vendor kernel.
---

import {BranchKernel, CharsiuSpeed, LatestRelease} from '@site/src/components/Generated';

# Using the NPU on the TaishanPi 3M

**Applies to:** Armbian (vendor and edge kernels); for the vendor images see [AI models](./ai/index.md)

The RK3576 NPU of the JLCLab TaishanPi 3M is used through a different
software stack on each Armbian kernel:

| Kernel | Stack | What to install |
|---|---|---|
| edge (mainline <BranchKernel slug="lckfb-taishanpi-3m" branch="edge" />) | charsiu, on the mainline `rocket` driver | `sudo apt install charsiu` |
| vendor (Rockchip <BranchKernel slug="lckfb-taishanpi-3m" branch="vendor" />) | Rockchip RKNPU driver with RKNN and RKLLM | `librknnrt.so`, `librkllmrt.so` from Rockchip's repositories |

The [device tree status](../armbian/index.md#device-tree-status) shows the NPU
described on the edge kernel.

## Mainline kernel (edge): charsiu {#mainline-kernel-edge-charsiu}

[charsiu](https://github.com/gahingwoo/charsiu) is an open LLM runtime for
the RK3576 NPU on a mainline kernel. It drives the NPU through the mainline
`rocket` driver, with no vendor library in the path. Latest release:
<LatestRelease repo="charsiu" />.

### What you need

- Armbian with the **edge** kernel. charsiu needs RK3576 support in the
  `rocket` driver, which Armbian's edge kernel carries. `armbian-config` switches kernels
  ([Kernels and overlays](../../system-usage/kernels.md)).
- Your user in the `render` group.
- A model in gguf format: llama, qwen2, qwen3, gemma3, gemma4 or phi3.
  `charsiu pull` downloads one.

### Install and run

charsiu is in the Armbian repository:

```bash
sudo apt update && sudo apt install charsiu
sudo usermod -aG render $USER   # then log out and in again
charsiu pull
charsiu "The capital of France is"
```

`charsiu` alone starts a conversation (or a guided setup on a new board),
`charsiu serve` starts an OpenAI and Anthropic compatible endpoint, and
`charsiu doctor` checks the setup. `CHARSIU_NPU=0` runs on the CPU only.

### Speed

A token is a piece of a word. charsiu's README has these figures from a
TaishanPi 3M, next to llama.cpp on the CPU:

<CharsiuSpeed against="llamaCpp" />

And from another RK3576 board, next to Rockchip's own rkllm:

<CharsiuSpeed against="vendor" />

### Chat window

[Charsiu Desktop](https://github.com/gahingwoo/charsiu-desktop) is a chat
app for charsiu, latest release <LatestRelease repo="charsiu-desktop" />.
On Armbian, install charsiu first, then the `.deb` or the AppImage from the
release:

```bash
sudo apt install ./charsiu-desktop_<version>_arm64.deb
```

The first start of a model takes about a minute while charsiu writes its
weight cache.

## Vendor kernel: Rockchip RKNN / RKLLM {#vendor-kernel-rockchip-rknn--rkllm}

On the vendor kernel the NPU is driven by Rockchip's RKNPU driver. Models
are converted on a PC: [RKNN-Toolkit2](https://github.com/airockchip/rknn-toolkit2)
for vision and other models, [RKLLM-Toolkit](https://github.com/airockchip/rknn-llm)
for LLMs. Both list the RK3576 as supported. See Rockchip's documentation
in those repositories for conversion.

TODO(source needed): whether Armbian's vendor image for the TaishanPi 3M
loads the RKNPU driver ([test status](../armbian/index.md#what-works)).

1. **Check the driver.** Rockchip's quick start queries the driver version
   with:

   ```bash
   dmesg | grep -i rknpu
   ```

2. **Install the runtime.** Copy `librknnrt.so` from
   `rknpu2/runtime/Linux/librknn_api/aarch64/` in rknn-toolkit2 to
   `/usr/lib` on the board. For LLMs, `librkllmrt.so` is in
   `rkllm-runtime/Linux/librkllm_api/aarch64/` in rknn-llm.
3. **Run an example.** rknn-toolkit2 has `rknpu2/examples/rknn_mobilenet_demo`
   (built on a PC with an aarch64 cross compiler, then copied to the board);
   rknn-llm has `examples/rkllm_api_demo`.

The vendor's wiki has RK3576 guides for this stack, migrated to this site as
[AI models](./ai/index.md) (for example the
[RKLLM quick start](./ai/rkllm-quick-start.md)). They target the vendor's own
images.

## Windows

Under Windows on Arm the NPU is driven by
[woa-rockchip-npu](https://github.com/gahingwoo/woa-rockchip-npu), which also
runs charsiu ([Install Windows](../other-systems/windows.md)).
