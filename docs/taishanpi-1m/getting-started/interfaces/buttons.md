---
title: Buttons on the TaishanPi 1M
sidebar_label: Buttons
description: The PWR, RST and REC buttons of the JLCLab TaishanPi 1M.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Buttons {#buttons}

**Applies to:** any system · **Source:** [LCKFB wiki: Buildroot system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html), [LCKFB wiki: Android system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="front" n={[11, 12, 13]} label="Buttons" />

The JLCLab TaishanPi 1M has three buttons. Their positions are shown in [Hardware](../../hardware/index.md).

- **PWR**: power button.
- **RST**: reset. Pressing it resets the board in hardware.
- **REC**: recovery. It connects to the SARADC_VIN0 input (10-bit resolution).

![Buttons: 1 PWR, 2 RST, 3 REC](/img/taishanpi-1m/interfaces/buttons.webp)

Hold REC, then press and release RST, to enter Loader (flashing) mode. See [Install a system](../install-system.md).
