---
title: Turn display outputs on and off
sidebar_label: Display outputs
description: Enable or disable the HDMI, DP and MIPI DSI outputs of the TaishanPi 3M by editing the device tree in the LCKFB Linux SDK.
---

# Turn display outputs on and off

**Applies to:** LCKFB vendor SDK (Debian 12, Ubuntu 24, Buildroot). Not applicable to Armbian (this changes the vendor SDK kernel). Source: [LCKFB wiki: Debian 12 display switch](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/debian12/display-switch.html), [LCKFB wiki: Ubuntu 24 display switch](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/ubuntu24/display-switch.html), [LCKFB wiki: Buildroot display switch](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/buildroot/display-switch.html)

How to turn the display outputs of the JLCLab TaishanPi 3M on or off by changing files in the SDK. The steps are the same for Debian 12, Ubuntu 24 and Buildroot; only the kernel build page differs.

## Video ports {#video-ports}

The RK3576 has three video ports, `vp0`, `vp1` and `vp2`, which can be assigned freely. Each video port can drive any one of `HDMI`, `eDP`, `DP` or `DSI-2`. In the default image:

| Video port | Default interface |
|---|---|
| vp0 | HDMI |
| vp1 | DP |
| vp2 | MIPI |

The resources of the three ports are independent, so one display interface can be turned off in the device tree without affecting the others. The ports differ in capability:

| Video port | Maximum resolution |
|---|---|
| vp0 | 4K@120Hz |
| vp1 | 2560x1600@60Hz |
| vp2 | 1920x1080@60Hz |

## Device tree {#device-tree}

The main device tree of the TaishanPi 3M is:

- `kernel-6.1/arch/arm64/boot/dts/rockchip/tspi-3m-rk3576.dts`

It includes many `.dtsi` files, each holding the predefined hardware configuration of one interface, so that each function can be switched separately.

## HDMI {#hdmi}

Open `kernel-6.1/arch/arm64/boot/dts/rockchip/tspi-3m-rk3576.dts` and find:

```c
#include "tspi-3m-rk3576-hdmi.dtsi"
```

Comment it out to turn off the HDMI output:

```c
// #include "tspi-3m-rk3576-hdmi.dtsi"
```

To turn HDMI back on, remove the comment again. Testing: [HDMI](../getting-started/interfaces/hdmi.md).

## DP {#dp}

Open `kernel-6.1/arch/arm64/boot/dts/rockchip/tspi-3m-rk3576.dts` and find:

```c
#include "tspi-3m-rk3576-dp.dtsi"
```

Comment it out:

```c
// #include "tspi-3m-rk3576-dp.dtsi"
```

To turn DP back on, remove the comment again. Testing: [DisplayPort](../getting-started/interfaces/displayport.md).

## MIPI DSI {#mipi-dsi}

`kernel-6.1/arch/arm64/boot/dts/rockchip/tspi-3m-rk3576.dts` has configurations for two MIPI screens (see [Accessories](../accessories.md)):

- `tspi-3m-rk3576-dsi-c41409463.dtsi` is for the MIPI touch screen with LCSC part number `C41409463`.
- `tspi-3m-rk3576-dsi-c42388916.dtsi` is for the MIPI touch screen with LCSC part number `C42388916`.

Find the two lines:

```c
// #include "tspi-3m-rk3576-dsi-c41409463.dtsi"
```

```c
// #include "tspi-3m-rk3576-dsi-c42388916.dtsi"
```

Remove the comment from one of them to enable that screen. For example, for the `C41409463` screen:

```c
#include "tspi-3m-rk3576-dsi-c41409463.dtsi"
```

To turn the MIPI output off again, comment the line out. Testing: [MIPI DSI](../getting-started/interfaces/mipi-dsi.md).

## Build and flash the kernel {#build-and-flash-the-kernel}

After changing the device tree, rebuild the kernel and flash the kernel image alone:

- Debian 12: [Build the kernel](./debian12-sdk.md#build-the-kernel)
- Ubuntu 24: [Build the kernel](./ubuntu24-sdk.md#build-the-kernel)
- Buildroot: [Build the kernel](./buildroot-sdk.md#build-the-kernel)

## Test {#test}

- HDMI: [HDMI](../getting-started/interfaces/hdmi.md)
- DP: [DisplayPort](../getting-started/interfaces/displayport.md)
- MIPI: [MIPI DSI](../getting-started/interfaces/mipi-dsi.md)
