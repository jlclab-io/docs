---
title: Enable the EC20 4G module
sidebar_label: Enable EC20 4G
description: Enable the EC20 4G module on the TaishanPi 3M by editing the device tree in the LCKFB Linux SDK and rebuilding the kernel.
---

# Enable the EC20 4G module

**Applies to:** LCKFB vendor SDK (Debian 12, Ubuntu 24, Buildroot). Not applicable to Armbian (this changes the vendor SDK kernel). Source: [LCKFB wiki: Debian 12 enable EC20-4G module](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/debian12/ec20-4g-enable.html), [LCKFB wiki: Ubuntu 24 enable EC20-4G module](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/ubuntu24/ec20-4g-enable.html), [LCKFB wiki: Buildroot enable EC20-4G module](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/buildroot/ec20-4g-enable.html)

How to enable the `EC20-4G` module on the JLCLab TaishanPi 3M by changing the device tree in the SDK. The steps are the same for Debian 12, Ubuntu 24 and Buildroot.

## Device tree {#device-tree}

The main device tree of the TaishanPi 3M is:

- `kernel-6.1/arch/arm64/boot/dts/rockchip/tspi-3m-rk3576.dts`

It includes many `.dtsi` files, each holding the predefined hardware configuration of one interface, so that each function can be switched separately.

## Change the device tree {#change-the-device-tree}

Open `kernel-6.1/arch/arm64/boot/dts/rockchip/tspi-3m-rk3576.dts` and find:

```c
// #include "tspi-3m-rk3576-ec20-4g.dtsi"
```

Remove the comment to enable the `EC20-4G` module:

```c
#include "tspi-3m-rk3576-ec20-4g.dtsi"
```

:::warning
With `tspi-3m-rk3576-ec20-4g.dtsi` enabled, make sure that:

- `tspi-3m-rk3576-pcie.dtsi` is commented out.
- `tspi-3m-rk3576-sata.dtsi` is commented out.

:::

## Build and flash the kernel {#build-and-flash-the-kernel}

Everything else the `EC20-4G` module needs is already in the SDK. Rebuild only the kernel and flash the kernel image alone:

- Debian 12: [Build the kernel](./debian12-sdk.md#build-the-kernel)
- Ubuntu 24: [Build the kernel](./ubuntu24-sdk.md#build-the-kernel)
- Buildroot: [Build the kernel](./buildroot-sdk.md#build-the-kernel)

## Test {#test}

See [4G (EC20)](../getting-started/interfaces/4g-ec20.md).
