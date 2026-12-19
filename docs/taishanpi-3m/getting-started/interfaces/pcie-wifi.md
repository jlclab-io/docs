---
title: PCIe Wi-Fi card
sidebar_label: PCIe Wi-Fi
description: Use an RTL8852BE PCIe Wi-Fi card in the mini PCIe slot of the TaishanPi 3M under the LCKFB vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# PCIe Wi-Fi card

**Applies to:** vendor Debian 12, Ubuntu 24 and Buildroot images; for Armbian see its [test results](../../armbian/index.md#what-works) · **Source:** [LCKFB wiki: Ubuntu 24 PCIe Wi-Fi](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/pcie-wifi.html), [LCKFB wiki: Debian 12 PCIe Wi-Fi](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/pcie-wifi.html), [LCKFB wiki: Buildroot PCIe Wi-Fi](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/pcie-wifi.html)

<InterfaceLocator board="3m" side="rear" n={19} label="Mini PCIe slot" />

A PCIe Wi-Fi card can go in the mini PCIe slot on the underside of the JLCLab TaishanPi 3M, in place of a 4G module or mSATA disk. The wiki uses a Realtek RTL8852BE card; see [Wi-Fi cards](../../accessories.md#wi-fi-cards) in Accessories.

:::note
LCKFB lists the RTL8852BE for testing and reference only, with no partnership with the seller. The wiki advises asking the seller for a metal extension board to fix the module in place.
:::

## Choose an image {#choose-an-image}

Use an image with the card model in its name. Download it from the cloud drive (see [Downloads](../../downloads.md)), in the folder of the system under `系统镜像/` (system images). The wiki uses these images:

| System | Folder | Image |
|---|---|---|
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_RTL8852BE.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_RTL8852BE.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_RTL8852BE.img` |

## Fit the card {#fit-the-card}

<img className="board-photo" style={{maxWidth: '320px', margin: '0 0 1rem'}} src={require('@site/static/img/accessories/rtl8852be-mini-pcie-c56508644.webp').default} alt="RTL8852BE Wi-Fi card in mini PCIe format" />

Insert the card, on its extension board, into the mini PCIe slot, fix it with the screw and connect the antennas. Then flash the image as described in [Full image](../install-system.md#full-image).

## Check the driver {#check-the-driver}

Check that the `wlan0` interface exists:

```bash
ifconfig
```

Check that `wlan0` uses the RTL8852BE driver:

```bash
readlink -f /sys/class/net/wlan0/device/driver
```

The output names the `rtl8852be` PCI driver:

```text
lckfb@linaro-alip:~$ readlink -f /sys/class/net/wlan0/device/driver
/sys/bus/pci/drivers/rtl8852be
```

## Ubuntu 24 and Debian 12 {#ubuntu-24-and-debian-12}

If `wlan0` exists, the Wi-Fi driver is loaded. Scan for networks (press `q` to leave the list):

```bash
sudo nmcli device wifi list
```

Connect, with the network name in place of `your-wifi-name` and the password in place of `your-wifi-password`:

```bash
sudo nmcli dev wifi connect "your-wifi-name" password "your-wifi-password" ifname wlan0
```

Test the connection with `ping`.

## Buildroot {#buildroot}

If `wlan0` exists, the Wi-Fi driver is loaded. Connect with `wpa_supplicant`:

1. Open `/etc/wpa_supplicant.conf` and set `ssid` (the network name) and `psk` (the password). For example:

   ```text
   ctrl_interface=/var/run/wpa_supplicant
   ap_scan=1
   update_config=1

   network={
           ssid="your-wifi-name"
           psk="your-wifi-password"
           key_mgmt=WPA-PSK
   }
   ```

2. Create the `/var/run/wpa_supplicant` directory:

   ```bash
   mkdir -p /var/run/wpa_supplicant
   ```

3. Stop any `wpa_supplicant` process that is already running:

   ```bash
   killall wpa_supplicant
   ```

4. Connect:

   ```bash
   wpa_supplicant -B -i wlan0 -c /etc/wpa_supplicant.conf
   ```

5. Optional, if no IP address was assigned automatically, request one:

   ```bash
   udhcpc -i wlan0
   ```

Test the connection with `ping`.
