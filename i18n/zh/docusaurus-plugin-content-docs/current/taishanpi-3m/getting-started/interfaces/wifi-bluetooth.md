---
title: Wi-Fi 和蓝牙（AP6256）
sidebar_label: Wi-Fi 和蓝牙
description: 在 LCKFB 厂商镜像下使用 TaishanPi 3M 板载 AP6256 模块连接 Wi-Fi 和蓝牙设备。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Wi-Fi 和蓝牙（AP6256）

**适用于：** LCKFB Debian 12、Ubuntu 24、Buildroot、Android 14 镜像；Armbian 见其[实测结果](../../armbian/index.md#what-works) · **来源：**[LCKFB wiki：Android14 AP6256 WiFi-BT](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/ap6256-wifibt.html)、[LCKFB wiki：Ubuntu24 AP6256 WiFi-BT](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/ap6256-wifibt.html)、[LCKFB wiki：Debian12 AP6256 WiFi-BT](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/ap6256-wifibt.html)、[LCKFB wiki：Buildroot AP6256 WiFi-BT](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/ap6256-wifibt.html)

<InterfaceLocator board="3m" side="front" n={[5, 6]} label="天线座和 AP6256" />

JLCLab TaishanPi 3M 板载 AP6256 模块，同时提供 Wi-Fi 和蓝牙。

## 安装天线 {#fit-the-antenna}

包装盒内附带一根天线，使用 Wi-Fi 和蓝牙都需要它。把天线接到 AP6256 模块旁标有 `ANT` 的天线座上（上图 5 号）。

## 选择镜像 {#choose-an-image}

选择文件名中带有 `ap6256` 的镜像。在网盘（见[下载](../../downloads.md)）的 `系统镜像/` 目录下对应系统的文件夹中下载。wiki 使用的镜像如下：

| 系统 | 目录 | 镜像 |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img` |

按照[成品镜像烧录](../install-system.md#full-image)烧录镜像。Linux 镜像下，以下步骤在[调试串口](./debug-serial.md)终端中进行。

## Android 14 {#android-14}

在 Android 界面中连接 Wi-Fi 网络、配对蓝牙设备。

## Ubuntu 24 和 Debian 12 {#ubuntu-24-and-debian-12}

### Wi-Fi {#wi-fi-ubuntu-debian}

查看 `wlan0` 接口是否存在：

```bash
ifconfig
```

存在 `wlan0` 说明 Wi-Fi 驱动已加载。扫描周围的 Wi-Fi 信号（按 `q` 退出列表）：

```bash
sudo nmcli device wifi list
```

连接 Wi-Fi，把 `WIFI名字` 和 `WIFI密码` 换成实际的网络名称和密码：

```bash
sudo nmcli dev wifi connect "WIFI名字" password "WIFI密码" ifname wlan0
```

连接成功后用 `ping` 测试网络。

### 蓝牙 {#bluetooth-ubuntu-debian}

查看 `hci0` 设备是否存在：

```bash
hciconfig -a
```

存在 `hci0` 说明蓝牙驱动已加载。扫描周围的蓝牙设备：

```bash
sudo bluetoothctl
scan on
```

配对并连接设备，把 `蓝牙设备MAC地址` 换成设备的 MAC 地址：

```bash
pair 蓝牙设备MAC地址
connect 蓝牙设备MAC地址
```

输入 `exit` 退出 `bluetoothctl`。

## Buildroot {#buildroot}

### Wi-Fi {#wi-fi-buildroot}

查看 `wlan0` 接口是否存在：

```bash
ifconfig
```

存在 `wlan0` 说明 Wi-Fi 驱动已加载。用 `wpa_supplicant` 连接：

1. 打开 `/etc/wpa_supplicant.conf`，修改 `ssid`（Wi-Fi 名称）和 `psk`（Wi-Fi 密码），例如：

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

2. 创建 `/var/run/wpa_supplicant` 目录：

   ```bash
   mkdir -p /var/run/wpa_supplicant
   ```

3. 关掉可能已经运行的 `wpa_supplicant` 进程：

   ```bash
   killall wpa_supplicant
   ```

4. 连接 Wi-Fi：

   ```bash
   wpa_supplicant -B -i wlan0 -c /etc/wpa_supplicant.conf
   ```

5. 可选：如果没有自动获取到 IP 地址，手动获取：

   ```bash
   udhcpc -i wlan0
   ```

连接成功后用 `ping` 测试网络。

### 蓝牙 {#bluetooth-buildroot}

查看 `hci0` 设备是否存在：

```bash
hciconfig -a
```

存在 `hci0` 说明蓝牙驱动已加载。启动 `bluetoothctl`，打开适配器并扫描：

```bash
bluetoothctl
power on
scan on
```

在 `bluetoothctl` 中配对、信任并连接设备，把 `蓝牙设备MAC地址` 换成设备的 MAC 地址：

```bash
pair 蓝牙设备MAC地址
trust 蓝牙设备MAC地址
connect 蓝牙设备MAC地址
```

输入 `exit` 退出 `bluetoothctl`。
