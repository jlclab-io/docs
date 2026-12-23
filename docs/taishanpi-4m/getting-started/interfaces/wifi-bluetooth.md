---
title: Wi-Fi and Bluetooth on the TaishanPi 4M
sidebar_label: Wi-Fi and Bluetooth
description: Use the RTL8852BE and RTL8852CE Wi-Fi and Bluetooth cards on the JLCLab TaishanPi 4M with the vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Wi-Fi and Bluetooth

**Applies to:** vendor Android 14, Buildroot, Debian 12 and Ubuntu 24 images; for Armbian see its [test results](../../armbian/index.md#tested-on-hardware) · **Source:** [LCKFB wiki: Android 14 PCIe](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/pcie.html), [LCKFB wiki: Buildroot PCIe](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/pcie.html), [LCKFB wiki: Debian 12 PCIe](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/pcie.html), [LCKFB wiki: Ubuntu 24 PCIe](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/pcie.html)

<InterfaceLocator board="4m" side="front" n={8} label="M.2 E-key" />

<InterfaceLocator board="4m" side="rear" n={25} label="Mini PCIe" />

The JLCLab TaishanPi 4M has no onboard wireless. LCKFB sells three
Wi-Fi and Bluetooth cards for it, with antennas
([accessories](../../accessories.md)):

| Card | Slot | LCSC part |
|---|---|---|
| RTL8852CE | M.2 E-key | [C56508642](https://www.lcsc.com/product-detail/C56508642.html) |
| RTL8852BE | M.2 E-key | [C56508643](https://www.lcsc.com/product-detail/C56508643.html) |
| RTL8852BE | mini PCIe | [C56508644](https://www.lcsc.com/product-detail/C56508644.html) |

- An **M.2 E-key** card works with every vendor image.
- A **mini PCIe** card needs an image with the mini PCIe slot in PCIe
  mode; the slot also takes the 4G module or an mSATA SSD. See
  [4G, mSATA or mini PCIe Wi-Fi](../../low-level-dev/device-tree-options.md#mini-pcie-4g-or-msata).

![RTL8852BE card in the M.2 E-key slot](/img/taishanpi-4m/wifi-m2-e-key.webp)

![RTL8852BE card in the mini PCIe slot](/img/taishanpi-4m/wifi-mini-pcie.webp)

With the right image, Wi-Fi and Bluetooth can be switched on after boot.

## Wi-Fi on Buildroot

Check that the interface exists and which driver it uses:

```bash
ifconfig
readlink -f /sys/class/net/wlan0/device/driver
```

The interface may have another name, such as `wlP2p33s0`; use the name
the system shows in the commands below.

Put the network name (`ssid`) and password (`psk`) in
`/etc/wpa_supplicant.conf`:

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

Then connect:

```bash
mkdir -p /var/run/wpa_supplicant
killall wpa_supplicant
wpa_supplicant -B -i wlan0 -c /etc/wpa_supplicant.conf
udhcpc -i wlan0   # only if no address was assigned
```

Test with `ping`.

## Wi-Fi on Debian and Ubuntu

The interface is `wlan0` or `wlP2p33s0`. Scan (press `q` to leave the
list) and connect with NetworkManager:

```bash
sudo nmcli device wifi list
sudo nmcli dev wifi connect "your-wifi-name" password "your-wifi-password" ifname wlan0
```

Replace `wlan0` with the interface name the system shows. Check that an
address was assigned and test with `ping`.

## Bluetooth on Buildroot

```bash
hciconfig
hciconfig hci0 up
bluetoothctl
```

## Bluetooth on Debian and Ubuntu

Check that `hci0` exists:

```bash
hciconfig -a
```

## Scan and pair

In `bluetoothctl` (all three Linux systems):

```text
power on
agent on
discoverable-timeout 0
scan on
scan off
```

Stop the scan with `scan off` once your device shows up. On Debian and
Ubuntu, LCKFB then pairs with:

```text
pair <MAC address>
trust <MAC address>
connect <MAC address>
```

`exit` leaves `bluetoothctl`.
