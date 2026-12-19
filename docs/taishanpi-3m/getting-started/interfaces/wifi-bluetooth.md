---
title: Wi-Fi and Bluetooth (AP6256)
sidebar_label: Wi-Fi and Bluetooth
description: Connect to Wi-Fi and pair Bluetooth devices with the onboard AP6256 module of the TaishanPi 3M under the LCKFB vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Wi-Fi and Bluetooth (AP6256)

**Applies to:** vendor Debian 12, Ubuntu 24, Buildroot and Android 14 images; for Armbian see its [test results](../../armbian/index.md#what-works) · **Source:** [LCKFB wiki: Android 14 AP6256 Wi-Fi and Bluetooth](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/ap6256-wifibt.html), [LCKFB wiki: Ubuntu 24 AP6256 Wi-Fi and Bluetooth](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/ap6256-wifibt.html), [LCKFB wiki: Debian 12 AP6256 Wi-Fi and Bluetooth](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/ap6256-wifibt.html), [LCKFB wiki: Buildroot AP6256 Wi-Fi and Bluetooth](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/ap6256-wifibt.html)

<InterfaceLocator board="3m" side="front" n={[5, 6]} label="Antenna connector and AP6256" />

The JLCLab TaishanPi 3M has an onboard AP6256 module, which provides both Wi-Fi and Bluetooth.

## Fit the antenna {#fit-the-antenna}

The box contains one antenna. Wi-Fi and Bluetooth need it. Connect it to the antenna connector marked `ANT` next to the AP6256 module (number 5 above).

## Choose an image {#choose-an-image}

Use an image with `ap6256` in its name. Download it from the cloud drive (see [Downloads](../../downloads.md)), in the folder of the system under `系统镜像/` (system images). The wiki uses these images:

| System | Folder | Image |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img` |

Flash the image as described in [Full image](../install-system.md#full-image). On the Linux images, log in on the [debug serial console](./debug-serial.md) for the steps below.

## Android 14 {#android-14}

Connect to a Wi-Fi network and pair Bluetooth devices from the Android user interface.

## Ubuntu 24 and Debian 12 {#ubuntu-24-and-debian-12}

### Wi-Fi {#wi-fi-ubuntu-debian}

Check that the `wlan0` interface exists:

```bash
ifconfig
```

If `wlan0` is there, the Wi-Fi driver is loaded. Scan for networks (press `q` to leave the list):

```bash
sudo nmcli device wifi list
```

Connect, with the network name and password filled in:

```bash
sudo nmcli dev wifi connect "your-wifi-name" password "your-wifi-password" ifname wlan0
```

`your-wifi-name` is the network name and `your-wifi-password` the password. Test the connection with `ping`.

### Bluetooth {#bluetooth-ubuntu-debian}

Check that the `hci0` device exists:

```bash
hciconfig -a
```

If `hci0` is there, the Bluetooth driver is loaded. Scan for devices:

```bash
sudo bluetoothctl
scan on
```

Pair and connect a device, with its MAC address in place of `device-mac`:

```bash
pair device-mac
connect device-mac
```

Type `exit` to leave `bluetoothctl`.

## Buildroot {#buildroot}

### Wi-Fi {#wi-fi-buildroot}

Check that the `wlan0` interface exists:

```bash
ifconfig
```

If `wlan0` is there, the Wi-Fi driver is loaded. Connect with `wpa_supplicant`:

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

### Bluetooth {#bluetooth-buildroot}

Check that the `hci0` device exists:

```bash
hciconfig -a
```

If `hci0` is there, the Bluetooth driver is loaded. Start `bluetoothctl`, power the adapter on and scan:

```bash
bluetoothctl
power on
scan on
```

In `bluetoothctl`, pair, trust and connect a device, with its MAC address in place of `device-mac`:

```bash
pair device-mac
trust device-mac
connect device-mac
```

Type `exit` to leave `bluetoothctl`.
