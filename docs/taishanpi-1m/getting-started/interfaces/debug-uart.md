---
title: Debug UART on the TaishanPi 1M
sidebar_label: Debug UART
description: Connect a USB-serial adapter to the debug UART of the JLCLab TaishanPi 1M and open a serial terminal at 1500000 baud.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Debug UART

**Applies to:** any system · **Source:** [LCKFB wiki: debugging tools](https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/debug-tools-use.html)

<InterfaceLocator board="1m" side="front" n={7} label="Debug UART" />

## Connector and cable

The JLCLab TaishanPi 1M has a debug connector marked DEBUG, a GH1.25 4-pin
socket. The wiki names its pins GND, TX, RX and VCC.

VCC on this connector is tied to the board's 5 V, so leave it unconnected.
Only TX, RX and GND go to the USB-serial adapter.

A practical cable is a GH1.25 4-pin lead with a plug on one end only; the
free wires take Dupont connectors for the adapter.

![USB to TTL adapter wired to the debug connector (TX, RX and GND)](/img/taishanpi-1m/interfaces/debug-uart-wiring.webp)

:::warning Baud rate
The console runs at **1500000 baud**, 8N1. Check that the USB-serial
adapter supports 1500000 baud or more; many do not.
:::

## Serial terminal

LCKFB describes two terminal programs.

### Electerm

[electerm](https://github.com/electerm/electerm) is an open-source
terminal for SSH and serial. Download it from its
[releases](https://github.com/electerm/electerm/releases) (on Windows, the
`win-x64-installer.exe` file) or [electerm.html5beta.com](https://electerm.html5beta.com/).

1. Create a new connection and choose the serial type.
2. Choose the COM port of the adapter.
3. Set the baud rate to 1500000. With a wrong rate the output is garbled
   or missing.
4. Connect. The board's log appears.

### MobaXterm

Download from [mobaxterm.mobatek.net](https://mobaxterm.mobatek.net/download.html).

1. Start MobaXterm as administrator.
2. Open a new session and choose Serial.
3. Choose the adapter's COM port.
4. Type 1500000 into the speed field. The drop-down list does not offer
   this value, so type it.
5. Confirm with OK. An empty window opens; press Enter to get the prompt.

## SSH

Once the board is on a network, log in over SSH instead; for Armbian see
[SSH](/system-usage/ssh).
