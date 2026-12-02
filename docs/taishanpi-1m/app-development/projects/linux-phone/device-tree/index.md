---
title: Linux device tree basics
sidebar_label: Device tree
description: Device tree file structure, the TaishanPi 1M device tree files and the dtc compiler, as used by the LCKFB Linux SDK.
---

# Linux device tree basics

Applies to: the LCKFB Linux SDK and a Linux PC (build host). From the LCKFB wiki: [Part 4: Linux device tree](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/device-tree.html).

Part 4 of the [Linux phone project](../index.md) for the JLCLab TaishanPi 1M. Video lesson (Chinese): [TaishanPi RK3566 training camp, lesson 3: Linux device tree](https://www.bilibili.com/video/BV1ax4y1C7x3/).

## Why the device tree

The device tree describes all the hardware of the chip and the board. The TaishanPi 1M Linux device tree is over 9,000 lines, almost all written by the SoC vendor. You only need the basic syntax, enough to read the files and change them from a template. The device tree only holds configuration; the kernel drivers use it.

Work based on a vendor SDK is mostly device tree work: the SDK already contains the drivers, so most custom changes (user GPIO, MIPI, eDP and HDMI screens, LEDs, the IR remote, Wi-Fi module matching) are device tree edits.

## What a device tree is

A device tree is a configuration file that describes hardware. It is a tree of **nodes** and **properties**. It starts at a root node, which can hold global properties and device nodes. Each device node has a path (for example `/cpu@0`) and properties (key-value pairs). Nodes can hold child nodes. Properties describe the device: name, type, register addresses, interrupts and so on.

### Terms

- **Device tree**: a data structure that describes hardware devices and how resources connect; a neutral, portable way to describe devices.
- **DTS** (device tree source): the source file, comparable to a C `.c` file.
- **DTSI** (device tree include): reusable parts of a device tree, included from other files with `#include`; comparable to a C `.h` file.
- **DTC** (device tree compiler): compiles DTS into DTB; comparable to gcc.
- **DTB** (device tree blob): the compiled binary; comparable to a `.hex` or `.bin` file.
- **Node**: a part of the tree that describes one device or resource. Each node has a unique path and a set of properties.
- **Property**: describes a node's features and configuration (name, address, interrupt number, register settings).
- **Property value**: the data of a property: integer, string, boolean and other types.
- **Parent and child node**: each node can have one parent and several children, which describe how devices connect.

### Goals of this part

- Understand the basic structure and syntax of a device tree.
- Roughly read the TaishanPi 1M device tree files.
- Know how to change the screen parameters used in the later parts.
- Read the Rockchip device tree guides and change the device tree from them.

## Device tree file structure

Device trees are written as `.dts` and `.dtsi` files. DTC compiles them into a `.dtb` file, which the kernel loads at boot to get the hardware information.

![A DTS file includes several DTSI files; DTC compiles them into one DTB](/img/taishanpi-1m/projects/linux-phone/device-tree-1.webp)

The device trees of all Rockchip 64-bit SoCs and boards, the TaishanPi 1M included, are in:

```
泰山派SDK/kernel/arch/arm64/boot/dts/rockchip$
```

Files in this directory (shortened):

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

There are only four kinds of file here:

- **DTS** (`.dts`): human-readable source that describes devices (name, type, address, interrupts). Compiled into a DTB.
- **DTSI** (`.dtsi`): device tree fragments reused by several DTS files through an include.
- **DTB** (`.dtb`): the binary compiled from a DTS by dtc, loaded and parsed by the operating system to configure and initialize drivers.
- **Makefile**: builds the DTS and DTSI files into DTB files.

In practice only the `.dts` and `.dtsi` files need editing. The TaishanPi 1M device tree files:

```
tspi-rk3566-core-v10.dtsi  tspi-rk3566-dsi-v10.dtsi  tspi-rk3566-gmac1-v10.dtsi  tspi-rk3566-user-v10-linux.dtb
tspi-rk3566-csi-v10.dtsi   tspi-rk3566-edp-v10.dtsi  tspi-rk3566-hdmi-v10.dtsi   tspi-rk3566-user-v10-linux.dts
rk3568-dram-default-timing.dtsi  rk3566.dtsi                                   rk3568.dtsi
```

| File | Contents |
|---|---|
| `rk3568.dtsi` | SoC configuration |
| `rk3566.dtsi` | includes `rk3568.dtsi` |
| `tspi-rk3566-core-v10.dtsi` | TaishanPi core configuration; rarely needs changes |
| `tspi-rk3566-edp-v10.dtsi` | eDP screen |
| `tspi-rk3566-dsi-v10.dtsi` | MIPI screen |
| `tspi-rk3566-hdmi-v10.dtsi` | HDMI screen |
| `tspi-rk3566-csi-v10.dtsi` | MIPI camera |
| `tspi-rk3566-gmac1-v10.dtsi` | Ethernet |
| `tspi-rk3566-user-v10.dts` | user configuration; includes all of the above |

### Include hierarchy

Starting from `tspi-rk3566-user-v10.dts`:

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

## The device tree compiler (DTC)

After a full SDK build, `SDK/kernel/arch/arm64/boot/dts/rockchip` contains `tspi-rk3566-user-v10-linux.dtb`. The full build first builds dtc, then uses it to compile the device tree. The dtc source and the built `dtc` executable are in `SDK/kernel/scripts/dtc`. Note this directory's absolute path (`pwd`) to call that dtc in the tests below.

Without the SDK, install dtc on its own:

```
sudo apt update
```

```
sudo apt install device-tree-compiler
```

Check the version:

```
dtc --version
```

### Compile (.dts and .dtsi to .dtb)

```
dtc -I dts -O dtb -o output_file.dtb input_file.dts
```

- `-I dts`: the input format is device tree source.
- `-O dtb`: the output format is device tree blob.
- `-o output_file.dtb`: the output file name.
- `input_file.dts`: the `.dts` file to compile.

### Decompile (.dtb to .dts)

```
dtc -I dtb -O dts -o output_file.dts input_file.dtb
```

- `-I dtb`: the input format is device tree blob.
- `-O dts`: the output format is device tree source.
- `-o output_file.dts`: the output file name.
- `input_file.dtb`: the `.dtb` file to decompile.

### Try it

Create `input_file.dts`:

```
/dts-v1/;

/ {
};
```

Compile it (with the SDK's dtc, prefix its path; an installed dtc needs no path; the commands below leave the path out):

```
dtc -I dts -O dtb -o output_file.dtb input_file.dts
```

Decompile it again:

```
dtc -I dtb -O dts -o backoutput_file.dts output_file.dtb
```

`ls` shows the new `backoutput_file.dts`, and `cat` shows the same content as the original file.

Continued in [Device tree syntax](./syntax.md): nodes, labels, aliases and properties, and the exercises.
