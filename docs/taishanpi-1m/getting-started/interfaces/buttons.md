---
title: Buttons on the TaishanPi 1M
sidebar_label: Buttons
description: The PWR, RST and REC buttons of the JLCLab TaishanPi 1M.
---

# Buttons {#buttons}

**Applies to:** any system · **Source:** [LCKFB wiki: Buildroot system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html), [LCKFB wiki: Android system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

The JLCLab TaishanPi 1M has three buttons. Their positions are shown in [Hardware](../../hardware/index.md).

- **PWR**: power button.
- **RST**: reset. Pressing it resets the board in hardware.
- **REC**: recovery. It connects to the SARADC_VIN0 input (10-bit resolution).

Hold REC, then press and release RST, to enter Loader (flashing) mode. See [Install a system](../install-system.md).
