---
title: Display configuration on the TaishanPi 4M
sidebar_label: Display configuration
description: Switch the HDMI, DP, MIPI DSI and eDP outputs of the JLCLab TaishanPi 4M on and off in the LCKFB SDK device tree, and assign display paths.
---

# Display configuration

**Applies to:** the LCKFB Android 14 and Linux SDKs. **Source:** LCKFB
wiki, screen configuration for
[Android 14](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/android14/display-switch.html),
[Buildroot](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/buildroot/display-switch.html) and
[Debian](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/debian/display-switch.html).

The outputs of the JLCLab TaishanPi 4M are switched on and off in the
device tree of the SDK. After a change, rebuild the kernel
([Android](./android-sdk.md#build-only-the-kernel),
[Linux](./linux-sdk.md#build-only-the-kernel)) and flash `boot.img`.

## Display paths

The RK3588 has four video ports (display paths), `vp0` to `vp3`. Each
can drive an HDMI, eDP, DP or MIPI DSI output, and a path serves only one
output at a time. If the path an output needs is taken, that output stays
dark. Defaults in LCKFB's images:

| Path | Default output |
|---|---|
| vp0 | HDMI TX0 |
| vp1 | HDMI TX1 |
| vp2 | DP |

`vp0` supports up to 7680 x 4320 at 60 Hz and needs `vp1` for that.
`vp3` supports up to 2048 x 1080 at 60 Hz.

| Output | Paths it can use |
|---|---|
| HDMI TX0, HDMI TX1 | vp0, vp1, vp2 |
| DP | vp0, vp1, vp2 |
| MIPI DSI0, DSI1 | vp2, vp3 |
| eDP | vp2 only |

## Device tree files

The main device tree is
`kernel-6.1\arch\arm64\boot\dts\rockchip\tspi-4m.dts`. It includes one
`.dtsi` file per interface, so each output is switched by commenting out
or restoring an `#include` line in `tspi-4m.dts`.

## HDMI

```c
#include "tspi-4m-hdmi-tx0.dtsi"
#include "tspi-4m-hdmi-tx1.dtsi"
```

Comment these out to switch HDMI off. The path of each output is set in
`tspi-4m-hdmi-tx0.dtsi` and `tspi-4m-hdmi-tx1.dtsi`.

### 8K over HDMI

8K takes both `vp0` and `vp1` for one output. In LCKFB's SDK, HDMI TX0
outputs 8K at 60 fps and HDMI TX1 8K at 30 fps. In the HDMI `.dtsi` file,
switch from the normal define to the 8K one:

```c
// #define TSPI_HDMI_TX0
#define TSPI_HDMI_TX0_8K
```

## DP

```c
#include "tspi-4m-DP0.dtsi"
```

Comment this out to switch DP off. The DP port is shared with ADB; only one
of them works at a time.

### 8K over DP

DP also needs `vp0` and `vp1` for 8K, at most 8K at 30 fps. In the DP
`.dtsi` file:

```c
// #define TSPI_DP_TX0
#define TSPI_DP_TX0_8K
```

## MIPI DSI

`tspi-4m.dts` has the two DSI outputs commented out. Restore the lines to
switch them on:

```c
#include "tspi-4m-mipi-dsi0.dtsi"
#include "tspi-4m-mipi-dsi1.dtsi"
```

The settings are for the 10.1 inch screen
([C41409463](https://www.lcsc.com/product-detail/C41409463.html)) by
default. For the 3.1 inch screen
([C42388916](https://www.lcsc.com/product-detail/C42388916.html)), change
the define in `tspi-4m-mipi-dsi0.dtsi` and `tspi-4m-mipi-dsi1.dtsi`:

```c
//#define TSPI_MIPI_TX0_10P1_800X1280
#define TSPI_MIPI_TX0_3P1_480X800
```

The cables that come with the 3.1 inch screen are too short; bring your
own.

## eDP

`tspi-4m.dts` has eDP commented out. Restore the line to switch it on:

```c
#include "tspi-4m-EDP1.dtsi"
```

eDP is converted from DP1 and works only on `vp2`. LCKFB brought it up
with an eDP panel bought on Taobao, the same model as on the TaishanPi 1M
([eDP](../getting-started/interfaces/edp.md)).
