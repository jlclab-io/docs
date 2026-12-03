---
title: PCIe Wi-Fi 网卡
sidebar_label: PCIe Wi-Fi
description: 在 LCKFB 厂商镜像下使用插在 TaishanPi 3M Mini PCIe 接口上的 RTL8852BE PCIe Wi-Fi 网卡。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# PCIe Wi-Fi 网卡

**适用于：** LCKFB Debian 12、Ubuntu 24、Buildroot 镜像；Armbian 见其[实测结果](../../armbian/index.md#what-works) · **来源：**[LCKFB wiki：Ubuntu24 PCIe WiFi 上网](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/pcie-wifi.html)、[LCKFB wiki：Debian12 PCIe WiFi 上网](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/pcie-wifi.html)、[LCKFB wiki：Buildroot PCIe WiFi 上网](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/pcie-wifi.html)

<InterfaceLocator board="3m" side="rear" n={19} label="Mini PCIe 插槽" />

JLCLab TaishanPi 3M 背面的 Mini PCIe 接口可以插 PCIe Wi-Fi 网卡，代替 4G 模块或 mSATA 硬盘。wiki 使用的是 Realtek RTL8852BE 网卡，见配件页的 [Wi-Fi 网卡](../../accessories.md#wi-fi-cards)。

:::note
LCKFB 列出 RTL8852BE 仅供测试和参考，与卖家无合作。wiki 建议购买时让商家赠送一个金属延长板，用来固定模块。
:::

## 选择镜像 {#choose-an-image}

选择文件名中带有对应网卡型号的镜像。在网盘（见[下载](../../downloads.md)）的 `系统镜像/` 目录下对应系统的文件夹中下载。wiki 使用的镜像如下：

| 系统 | 目录 | 镜像 |
|---|---|---|
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_RTL8852BE.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_RTL8852BE.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_RTL8852BE.img` |

## 安装网卡 {#fit-the-card}

<img className="board-photo" style={{maxWidth: '320px', margin: '0 0 1rem'}} src={require('@site/static/img/accessories/rtl8852be-mini-pcie-c56508644.webp').default} alt="mini PCIe 规格的 RTL8852BE 无线网卡" />

把装在延长板上的网卡插入 Mini PCIe 接口，用螺丝固定，并接好天线。然后按照[成品镜像烧录](../install-system.md#full-image)烧录镜像。

## 检查驱动 {#check-the-driver}

查看 `wlan0` 接口是否存在：

```bash
ifconfig
```

查看 `wlan0` 使用的是否是 RTL8852BE 的驱动：

```bash
readlink -f /sys/class/net/wlan0/device/driver
```

输出中是 `rtl8852be` PCI 驱动：

```text
lckfb@linaro-alip:~$ readlink -f /sys/class/net/wlan0/device/driver
/sys/bus/pci/drivers/rtl8852be
```

## Ubuntu 24 和 Debian 12 {#ubuntu-24-and-debian-12}

存在 `wlan0` 说明 Wi-Fi 驱动已加载。扫描周围的 Wi-Fi 信号（按 `q` 退出列表）：

```bash
sudo nmcli device wifi list
```

连接 Wi-Fi，把 `WIFI名字` 和 `WIFI密码` 换成实际的网络名称和密码：

```bash
sudo nmcli dev wifi connect "WIFI名字" password "WIFI密码" ifname wlan0
```

连接成功后用 `ping` 测试网络。

## Buildroot {#buildroot}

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
