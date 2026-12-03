---
title: Linux 设备树基础
sidebar_label: 设备树
description: 设备树文件结构、TaishanPi 1M 的设备树文件和 dtc 编译器，以 LCKFB Linux SDK 为准。
---

# Linux 设备树基础 {#linux-device-tree-basics}

**适用于：** Linux 编译主机上的 LCKFB Linux SDK · **来源：** [LCKFB wiki：第四部分：Linux设备树](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/device-tree.html)

JLCLab TaishanPi 1M [Linux 小手机项目](../index.md)的第四部分。视频课程：[立创·泰山派RK3566 Linux开发板训练营第三课：Linux设备树](https://www.bilibili.com/video/BV1ax4y1C7x3/)。

## 为什么学设备树 {#why-the-device-tree}

设备树描述了芯片和开发板的全部硬件信息。TaishanPi 1M 的 Linux 设备树有九千多行，几乎都是原厂工程师写的。只需掌握基本语法，能看懂并对照模板修改即可。设备树只是写配置的地方，真正使用它的是内核驱动。

基于原厂 SDK 的开发，修改最多的就是设备树：SDK 已经带好了驱动，多数定制（用户 GPIO、MIPI、eDP 和 HDMI 屏、LED、红外遥控、Wi-Fi 模块匹配等）都是改设备树。

## 什么是设备树 {#what-a-device-tree-is}

设备树是描述硬件信息的配置文件，由 **节点**（Node）和 **属性**（Property）组成，结构像一棵树。它从根节点开始，根节点可以包含全局属性和设备节点。每个设备节点有一个路径（例如 `/cpu@0`）和多个属性（键值对），节点下还可以有子节点。属性描述设备的特性，如名称、类型、寄存器地址、中断信息等。

### 常见术语 {#terms}

- **设备树（Device Tree）**：描述硬件设备和资源连接的数据结构，一种中立、可移植的设备描述方法。
- **DTS**（设备树源文件）：设备树的源码，相当于 C 语言的 `.c` 文件。
- **DTSI**（设备树包含文件）：可复用的设备树片段，通过 `#include` 在其他文件中引用，相当于 C 语言的 `.h` 文件。
- **DTC**（设备树编译器）：把 DTS 编译成 DTB，相当于 gcc。
- **DTB**（设备树二进制文件）：编译生成的二进制文件，相当于 `.hex` 或 `.bin` 文件。
- **节点**：设备树中描述一个硬件设备或资源的独立部分，每个节点有唯一的路径和一组属性。
- **属性**：描述节点的特征和配置（名称、地址、中断号、寄存器配置等）。
- **属性值**：属性的具体数据，可以是整数、字符串、布尔值等。
- **父节点和子节点**：每个节点可以有一个父节点和多个子节点，用来描述设备之间的连接关系。

### 学习目标 {#goals-of-this-part}

- 了解设备树的基本结构和语法。
- 大致看懂 TaishanPi 1M 的设备树文件。
- 知道后面屏幕相关的设备树参数如何修改。
- 能看懂瑞芯微官方的设备树指导文档，并按文档修改设备树。

## 设备树文件结构 {#device-tree-file-structure}

设备树写在 `.dts` 和 `.dtsi` 文件里，用 DTC 编译成 `.dtb` 文件，内核启动时加载它获取硬件信息。

![一个 DTS 包含多个 DTSI，经 DTC 编译成一个 DTB](/img/taishanpi-1m/projects/linux-phone/device-tree-1.webp)

瑞芯微所有 64 位处理器和开发板的设备树（包括 TaishanPi 1M）都在下面的目录：

```
泰山派SDK/kernel/arch/arm64/boot/dts/rockchip$
```

该目录下的文件（有删减）：

```
泰山派SDK/kernel/arch/arm64/boot/dts/rockchip$ ls -a
Makefile
rk3326-863-lp3-v10.dts                       rk3566-box-demo-v10-android9.dts
rk3326-863-lp3-v10.dtsi                      rk3566-box-demo-v10.dts
rk3326-863-lp3-v10-rkisp1.dts                rk3566-box-demo-v10.dtsi
rk3326-86v-v10.dts                           rk3566-box.dtsi
rk3326.dtsi                                  rk3566.dtsi
rk3326-evb-ai-va-v10.dts                     rk3566-eink.dtsi
rk3326-evb-ai-va-v11.dts                     rk3566-evb1-ddr4-v10.dts
rk3326-evb-ai-va-v11-i2s-dmic.dts            rk3566-evb1-ddr4-v10.dtsi
rk3326-evb-ai-va-v12.dts                     rk3566-evb1-ddr4-v10-linux.dts
rk3326-evb-ext-sii902x-rgb-to-hdmi-v10.dtsi  rk3566-evb1-ddr4-v10-lvds.dts
rk3326-evb-lp3-v10-avb.dts                   rk3566-evb2-lp4x-v10.dts
rk3326-evb-lp3-v10.dts                       rk3566-evb2-lp4x-v10.dtsi
rk3326-evb-lp3-v10.dtsi                      rk3566-evb2-lp4x-v10-edp.dts
rk3326-evb-lp3-v10-linux.dts                 rk3566-evb2-lp4x-v10-eink.dts
rk3326-evb-lp3-v10-robot-linux.dts           rk3566-evb2-lp4x-v10-i2s-mic-array.dts
rk3326-evb-lp3-v10-robot-no-gpu-linux.dts    rk3566-evb2-lp4x-v10-linux.dts
rk3326-evb-lp3-v11-avb.dts                   rk3566-evb2-lp4x-v10-pdm-mic-array.dts
rk3326-evb-lp3-v11.dts                       rk3566-evb3-ddr3-v10.dts
rk3326-evb-lp3-v12-linux.dts                 rk3566-evb3-ddr3-v10.dtsi
rk3326-linux.dtsi                            rk3566-evb3-ddr3-v10-linux.dts
rk3328-android.dtsi                          rk3566-evb5-lp4x-v10.dts
rk3328-box-liantong-avb.dts                  rk3566-evb5-lp4x-v10.dtsi
rk3328-box-liantong.dts                      rk3566-evb.dtsi
rk3328-box-liantong.dtsi                     rk3566-evb-mipitest-v10.dts
rk3328-box-plus-dram-timing.dtsi             rk3566-evb-mipitest-v10.dtsi
rk3328-dram-2layer-timing.dtsi               rk3566-rk817-eink.dts
rk3328-dram-default-timing.dtsi              rk3566-rk817-eink-w103.dts
rk3328.dtsi                                  rk3566-rk817-eink-w6.dts
rk3328-evb-android-avb.dts                   rk3566-rk817-tablet.dts
rk3328-evb-android.dts                       rk3566-rk817-tablet-k108.dts
rk3328-evb-android.dtsi                      rk3566-rk817-tablet-rkg11.dts
rk3328-evb.dts                               rk3566-rk817-tablet-v10.dts
rk3328-roc-cc.dts                            rk3568-amp.dtsi
rk3328-rock64-android-avb.dts                rk3568-android9.dtsi
rk3328-rock64-android.dts                    rk3568-android.dtsi
rk3328-rock64-android.dtsi                   rk3568-dram-default-timing.dtsi
rk3328-rock64.dts                            rk3568.dtsi
rk3358.dtsi                                  rk3568-evb1-ddr4-v10-android9.dts
rk3358-evb-ddr3.dtsi                         rk3568-evb1-ddr4-v10.dts
rk3358-evb-ddr3-v10-linux.dts                rk3568-evb1-ddr4-v10.dtsi
rk3358-linux.dtsi                            rk3568-evb1-ddr4-v10.dtsi3
rk3358m-vehicle-ddr3.dtsi                    rk3568-evb1-ddr4-v10-linux.dts
rk3358m-vehicle-v10.dts                      rk3568-evb1-ddr4-v10-linux-spi-nor.dts
rk3368-808.dtsi                              rk3568-evb2-lp4x-v10-bt1120-to-hdmi.dts
rk3368-808-evb.dts                           rk3568-evb2-lp4x-v10.dts
rk3368a-817-tablet-bnd.dts                   rk3568-evb2-lp4x-v10.dtsi
rk3368a-817-tablet.dts                       rk3568-evb4-lp3-v10.dts
rk3368-android.dtsi                          rk3568-evb5-ddr4-v10.dts
rk3368-cif-sensor.dtsi                       rk3568-evb5-ddr4-v10.dtsi
rk3368-dram-default-timing.dtsi              rk3568-evb6-ddr3-v10.dts
rk3368.dtsi                                  rk3568-evb6-ddr3-v10.dtsi
rk3368-evb-act8846.dts                       rk3568-evb6-ddr3-v10-linux.dts
rk3368-evb.dtsi                              rk3568-evb6-ddr3-v10-rk628-bt1120-to-hdmi.dts
rk3368-geekbox.dts                           rk3568-evb6-ddr3-v10-rk628-rgb2hdmi.dts
rk3368-lion.dtsi                             rk3568-evb6-ddr3-v10-rk630-bt656-to-cvbs.dts
rk3368-lion-haikou.dts                       rk3568-evb7-ddr4-v10.dts
rk3368-orion-r68-meta.dts                    rk3568-evb.dtsi
rk3368-p9-avb.dts                            rk3568-iotest-ddr3-v10.dts
rk3368-p9.dts                                rk3568-iotest-ddr3-v10-linux.dts
rk3368-p9.dtsi                               rk3568-linux.dtsi
rk3368-px5-evb-android.dts                   rk3568-nvr-demo-v10.dts
rk3368-px5-evb.dts                           rk3568-nvr-demo-v10.dtsi
rk3368-r88-dcdc.dts                          rk3568-nvr-demo-v10-linux.dts
rk3368-r88.dts                               rk3568-nvr-demo-v10-linux-spi-nand.dts
rk3368-sheep.dts                             rk3568-nvr-demo-v12.dtsi
rk3368-sheep-lvds.dts                        rk3568-nvr-demo-v12-linux.dts
rk3368-sziauto-rk618.dts                     rk3568-nvr-demo-v12-linux-spi-nand.dts
rk3368-tablet.dts                            rk3568-nvr.dtsi
rk3368-xikp-avb.dts                          rk3568-nvr-linux.dtsi
rk3368-xikp.dts                              rk3568-pinctrl.dtsi
rk3368-xikp.dtsi                             rk630.dtsi
rk3399-android.dtsi                          rk630-rk3568-ddr3-v10.dts
rk3399-box.dtsi                              rockchip-pinconf.dtsi
rk3399-box-rev1.dts                          tspi-rk3566-core-v10.dtsi
rk3399-box-rev2.dts                          tspi-rk3566-csi-v10.dtsi
rk3399-dram-default-timing.dtsi              tspi-rk3566-dsi-v10.dtsi
rk3399.dtsi                                  tspi-rk3566-edp-v10.dtsi
rk3399-early-opp.dtsi                        tspi-rk3566-gmac1-v10.dtsi
rk3399-evb-cros.dtsi                         tspi-rk3566-hdmi-v10.dtsi
rk3399-evb.dts                               tspi-rk3566-user-v10-linux.dtb
rk3399-evb.dtsi                              .tspi-rk3566-user-v10-linux.dtb.cmd
rk3399-evb-ind.dtsi                          .tspi-rk3566-user-v10-linux.dtb.d.dtc.tmp
rk3399-evb-ind-lpddr4-android-avb.dts        .tspi-rk3566-user-v10-linux.dtb.d.pre.tmp
rk3399-evb-ind-lpddr4-android.dts            .tspi-rk3566-user-v10-linux.dtb.dts.tmp
rk3399-evb-ind-lpddr4-linux.dts              .tspi-rk3566-user-v10-linux.dtb.dts.tmp.domain
rk3399-evb-ind-lpddr4-v13-android-avb.dts    tspi-rk3566-user-v10-linux.dts
rk3399-evb-rev1-android.dts
```

归类下来只有四种文件：

- **DTS**（`.dts`）：人可读的源文件，描述设备名称、类型、地址、中断等，编译成 DTB。
- **DTSI**（`.dtsi`）：可被多个 DTS 包含复用的设备树片段。
- **DTB**（`.dtb`）：dtc 由 DTS 编译出的二进制文件，由操作系统加载解析，用于驱动的配置和初始化。
- **Makefile**：把 DTS 和 DTSI 编译成 DTB 的构建脚本。

实际只需要关心 `.dts` 和 `.dtsi`。TaishanPi 1M 相关的设备树文件：

```
tspi-rk3566-core-v10.dtsi  tspi-rk3566-dsi-v10.dtsi  tspi-rk3566-gmac1-v10.dtsi  tspi-rk3566-user-v10-linux.dtb
tspi-rk3566-csi-v10.dtsi   tspi-rk3566-edp-v10.dtsi  tspi-rk3566-hdmi-v10.dtsi   tspi-rk3566-user-v10-linux.dts
rk3568-dram-default-timing.dtsi  rk3566.dtsi                                   rk3568.dtsi
```

| 文件 | 内容 |
|---|---|
| `rk3568.dtsi` | 主控相关配置 |
| `rk3566.dtsi` | 包含 `rk3568.dtsi` |
| `tspi-rk3566-core-v10.dtsi` | TaishanPi 核心配置，后期几乎不需要改动 |
| `tspi-rk3566-edp-v10.dtsi` | eDP 显示屏 |
| `tspi-rk3566-dsi-v10.dtsi` | MIPI 显示屏 |
| `tspi-rk3566-hdmi-v10.dtsi` | HDMI 显示屏 |
| `tspi-rk3566-csi-v10.dtsi` | MIPI 摄像头 |
| `tspi-rk3566-gmac1-v10.dtsi` | 网口 |
| `tspi-rk3566-user-v10.dts` | 用户自定义配置，包含上面所有文件 |

### 设备树之间的调用关系 {#include-hierarchy}

从 `tspi-rk3566-user-v10.dts` 开始：

```
tspi-rk3566-user-v10.dts
    rk3566.dtsi
        rk3568.dtsi
            rk3568-dram-default-timing.dtsi
    rk3568-android.dtsi
    tspi-rk3566-core-v10.dtsi
    tspi-rk3566-edp-v10.dtsi
    tspi-rk3566-dsi-v10.dtsi
    tspi-rk3566-hdmi-v10.dtsi
    tspi-rk3566-csi-v10.dtsi
    tspi-rk3566-gmac1-v10.dtsi
```

## 设备树编译器 DTC {#the-device-tree-compiler-dtc}

全编译过 SDK 后，`SDK/kernel/arch/arm64/boot/dts/rockchip` 下会生成 `tspi-rk3566-user-v10-linux.dtb`。全编译时先编译出 dtc，再用它编译设备树。dtc 的源码和生成的 `dtc` 可执行文件在 `SDK/kernel/scripts/dtc`，用 `pwd` 记下这个目录的绝对路径，后面的测试用绝对路径调用它。

还没有 SDK 时，可以单独安装 dtc：

```
sudo apt update
```

```
sudo apt install device-tree-compiler
```

检查版本：

```
dtc --version
```

### 编译（从 .dts 和 .dtsi 到 .dtb） {#compile-dts-and-dtsi-to-dtb}

```
dtc -I dts -O dtb -o output_file.dtb input_file.dts
```

- `-I dts`：输入格式为设备树源文件。
- `-O dtb`：输出格式为设备树二进制文件。
- `-o output_file.dtb`：输出文件名。
- `input_file.dts`：要编译的 `.dts` 文件。

### 反编译（从 .dtb 到 .dts） {#decompile-dtb-to-dts}

```
dtc -I dtb -O dts -o output_file.dts input_file.dtb
```

- `-I dtb`：输入格式为设备树二进制文件。
- `-O dts`：输出格式为设备树源文件。
- `-o output_file.dts`：输出文件名。
- `input_file.dtb`：要反编译的 `.dtb` 文件。

### 实操 {#try-it}

创建 `input_file.dts`：

```
/dts-v1/;

/ {
};
```

编译（使用 SDK 里的 dtc 要带上路径，自己安装的不用；下面的命令都省略了路径）：

```
dtc -I dts -O dtb -o output_file.dtb input_file.dts
```

再反编译回来：

```
dtc -I dtb -O dts -o backoutput_file.dts output_file.dtb
```

`ls` 能看到生成的 `backoutput_file.dts`，`cat` 查看内容与原文件相同。

下一页 [设备树语法](./syntax.md)：节点、标签、别名、属性和课后作业。
