---
title: TaishanPi 4M 的 Wi-Fi 和蓝牙
sidebar_label: Wi-Fi 和蓝牙
description: 在原厂镜像上使用 JLCLab TaishanPi 4M 的 RTL8852BE 和 RTL8852CE Wi-Fi 蓝牙模组。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Wi-Fi 和蓝牙 {#wi-fi-and-bluetooth}

**适用于：** 原厂 Android 14、Buildroot、Debian 12 和 Ubuntu 24 镜像；Armbian 见[实测结果](../../armbian/index.md#tested-on-hardware) · **来源：** [LCKFB wiki：Android 14 PCIe 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/pcie.html)、[LCKFB wiki：Buildroot PCIe 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/pcie.html)、[LCKFB wiki：Debian 12 PCIe 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/pcie.html)、[LCKFB wiki：Ubuntu 24 PCIe 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/pcie.html)

<InterfaceLocator board="4m" side="front" n={8} label="M.2 E-KEY" />

<InterfaceLocator board="4m" side="rear" n={25} label="MINI PCIe" />

JLCLab TaishanPi 4M 板上没有无线模块。LCKFB 为它出了三款 Wi-Fi 蓝牙模组，都带天线（[配件](../../accessories.md)）：

| 模组 | 接口 | LCSC 编号 |
|---|---|---|
| RTL8852CE | M.2 E-KEY | [C56508642](https://www.lcsc.com/product-detail/C56508642.html) |
| RTL8852BE | M.2 E-KEY | [C56508643](https://www.lcsc.com/product-detail/C56508643.html) |
| RTL8852BE | MINI PCIe | [C56508644](https://www.lcsc.com/product-detail/C56508644.html) |

- **M.2 E-KEY** 模组所有原厂镜像都支持。
- **MINI PCIe** 模组需要 MINI PCIe 插槽工作在 PCIe 模式的镜像；这个插槽也用于 4G 模块或 mSATA 固态硬盘，见[设备树选项](../../low-level-dev/device-tree-options.md#mini-pcie-4g-or-msata)。

![插在 M.2 E-KEY 插槽里的 RTL8852BE 模组](/img/taishanpi-4m/wifi-m2-e-key.webp)

![插在 MINI PCIe 插槽里的 RTL8852BE 模组](/img/taishanpi-4m/wifi-mini-pcie.webp)

镜像正确时，上电后就能打开 Wi-Fi 和蓝牙。

## Buildroot 上的 Wi-Fi {#wi-fi-on-buildroot}

检查网卡是否存在、用的是哪个驱动：

```bash
ifconfig
readlink -f /sys/class/net/wlan0/device/driver
```

网卡名可能不是 `wlan0`，比如 `wlP2p33s0`，下面的命令里换成系统识别出的名字。

在 `/etc/wpa_supplicant.conf` 里填入 Wi-Fi 名称（`ssid`）和密码（`psk`）：

```text
ctrl_interface=/var/run/wpa_supplicant
ap_scan=1
update_config=1
network={
        ssid="wifi名称"
        psk="WiFi密码"
        key_mgmt=WPA-PSK
}
```

然后连接：

```bash
mkdir -p /var/run/wpa_supplicant
killall wpa_supplicant
wpa_supplicant -B -i wlan0 -c /etc/wpa_supplicant.conf
udhcpc -i wlan0   # 没有自动获取到 IP 时再执行
```

用 `ping` 测试。

## Debian 和 Ubuntu 上的 Wi-Fi {#wi-fi-on-debian-and-ubuntu}

网卡名是 `wlan0` 或 `wlP2p33s0`。用 NetworkManager 扫描（按 `q` 退出列表）并连接：

```bash
sudo nmcli device wifi list
sudo nmcli dev wifi connect "WIFI名字" password "WIFI密码" ifname wlan0
```

把 `wlan0` 换成系统识别出的网卡名。确认获取到了 IP 地址，再用 `ping` 测试。

## Buildroot 上的蓝牙 {#bluetooth-on-buildroot}

```bash
hciconfig
hciconfig hci0 up
bluetoothctl
```

## Debian 和 Ubuntu 上的蓝牙 {#bluetooth-on-debian-and-ubuntu}

检查 `hci0` 是否存在：

```bash
hciconfig -a
```

## 扫描与配对 {#scan-and-pair}

在 `bluetoothctl` 里（三个 Linux 系统都一样）：

```text
power on
agent on
discoverable-timeout 0
scan on
scan off
```

扫描到自己的设备后用 `scan off` 停止扫描。在 Debian 和 Ubuntu 上，LCKFB 接着这样配对：

```text
pair <MAC 地址>
trust <MAC 地址>
connect <MAC 地址>
```

`exit` 退出 `bluetoothctl`。
