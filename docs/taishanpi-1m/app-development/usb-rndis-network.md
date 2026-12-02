---
title: USB network sharing (RNDIS)
sidebar_label: USB network (RNDIS)
description: Share a Windows PC's internet connection with the TaishanPi 1M over its USB-C cable using RNDIS.
---

# USB network sharing (RNDIS) {#usb-network-sharing-rndis}

Applies to: the LCKFB vendor Ubuntu 20.04.6 image, with a Windows 10 Pro PC. Not tested on Armbian. From the LCKFB wiki: [USB network sharing tutorial (RNDIS)](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/usb-share-network-rndis.html).

The JLCLab TaishanPi 1M can act as a USB network adapter (RNDIS) on its USB-C port, and Windows can share its internet connection over that link. Windows 10 includes the RNDIS driver, so nothing needs installing on the PC. On the board the kernel must support it; other LCKFB images than Ubuntu were not tested.

## Kernel support {#kernel-support}

The LCKFB kernel with RNDIS support adds these options to `rockchip_linux_defconfig`:

```
diff --git a/arch/arm64/configs/rockchip_linux_defconfig b/arch/arm64/configs/rockchip_linux_defconfig
index c5bb7a887f9f..a7bcc2b744e6 100755
--- a/arch/arm64/configs/rockchip_linux_defconfig
+++ b/arch/arm64/configs/rockchip_linux_defconfig
@@ -438,9 +438,14 @@ CONFIG_USB_GADGET_VBUS_DRAW=500
 CONFIG_USB_CONFIGFS=y
 CONFIG_USB_CONFIGFS_UEVENT=y
 CONFIG_USB_CONFIGFS_ACM=y
+CONFIG_USB_CONFIGFS_ECM=y
+CONFIG_USB_CONFIGFS_ECM_SUBSET=y
+CONFIG_USB_CONFIGFS_RNDIS=y
+CONFIG_USB_CONFIGFS_EEM=y
 CONFIG_USB_CONFIGFS_MASS_STORAGE=y
 CONFIG_USB_CONFIGFS_F_FS=y
 CONFIG_USB_CONFIGFS_F_UVC=y
+CONFIG_USB_ETH=y
 CONFIG_MMC=y
 CONFIG_MMC_BLOCK_MINORS=32
 CONFIG_MMC_TEST=y
```

LCKFB provides ready-made files for the two board versions. They are in the LCKFB cloud drive ([Downloads](../downloads.md)) under `第06章.【立创·泰山派】系统镜像\【镜像】Ubuntu\USB共享网络的相关文件【RNDIS】`:

- `boot.img`: the kernel with RNDIS support.
- `Tspi_Linux_config.cfg`: the flashing tool configuration file.
- `README.txt`
- `ubuntu20.04_hdmi_20240220_RNDIS_update.img`: the full Ubuntu image with RNDIS support.

:::note
The wiki text gives this folder under `第07章.【立创·泰山派】系统镜像`. Its own screenshot of the cloud drive, and the Downloads page, place the system images in chapter 06 (`第06章`).
:::

### 2 GB RAM + 16 GB eMMC version {#2-gb-ram-16-gb-emmc-version}

Two ways; pick one.

**Update only the kernel.** Download `boot.img` and the configuration file. Open the Rockchip flashing tool (RKDevTool) and put the board in Loader mode. In the "下载镜像" (Download Image) tab, untick all rows, tick only `boot` (address `0x00008000`), and set its path to the downloaded `boot.img`. Tick "强制按地址写" (Write by address) and click "执行" (Run). The log ends with the boot partition downloaded at 100 %.

**Flash the full image.** Download `ubuntu20.04_hdmi_20240220_RNDIS_update.img` and write it to eMMC as described in [Install a system](../getting-started/install-system.md).

### 1 GB RAM, no eMMC version {#1-gb-ram-no-emmc-version}

The only way is to rebuild the microSD card. Download `ubuntu20.04_hdmi_20240220_RNDIS_update.img` and make a bootable microSD card from it as described in [Install a system](../getting-started/install-system.md).

## Share the PC connection {#share-the-pc-connection}

On the Windows 10 PC:

1. Open Control Panel -> Network and Internet -> Network Connections (Chinese Windows: `控制面板\网络和 Internet\网络连接`).
2. Find the adapter whose description starts with `Remote NDIS`. Its name depends on the PC (in the wiki it is Ethernet 3).
3. Open the Properties of the adapter that has internet access, go to the Sharing tab, tick "Allow other network users to connect through this computer's Internet connection", choose the Remote NDIS adapter as the home network connection, and click OK.

## Configure Ubuntu {#configure-ubuntu}

Open a terminal on the board. The wiki uses MobaXterm on the serial console at 1500000 baud (see [Debug UART](../getting-started/interfaces/debug-uart.md)).

Check that the `usb0` interface exists:

```
sudo ifconfig -a
```

If it does, get an address by DHCP, so no manual IP setup is needed:

```
sudo dhclient usb0
```

## Test the connection {#test-the-connection}

### Ping the board from the PC {#ping-the-board-from-the-pc}

Find the address the board received; it differs on every setup:

```
sudo ifconfig
```

In the wiki, `usb0` got `192.168.137.162`. On the PC, open a command prompt (search for `cmd` in the Start menu) and ping that address:

```
ping 192.168.137.162
```

The board answers.

### Ping the internet from the board {#ping-the-internet-from-the-board}

In the board terminal:

```
ping www.baidu.com
```

The board reaches the internet. With the network up, SSH and other tools can connect to the board.
