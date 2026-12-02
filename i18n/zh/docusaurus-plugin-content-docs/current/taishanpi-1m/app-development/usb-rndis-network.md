---
title: USB 共享网络（RNDIS）
sidebar_label: USB 共享网络（RNDIS）
description: 通过 USB-C 线和 RNDIS，把 Windows 电脑的网络共享给 TaishanPi 1M。
---

# USB 共享网络（RNDIS） {#usb-network-sharing-rndis}

适用于：LCKFB 官方 Ubuntu 20.04.6 镜像，电脑为 Windows 10 专业版。未在 Armbian 上公开测试。来源：LCKFB wiki [USB共享网络教程【RNDIS】](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/usb-share-network-rndis.html)。

JLCLab TaishanPi 1M 可以在 USB-C 口上作为 USB 虚拟网卡（RNDIS），Windows 再通过这条链路共享自己的网络。Windows 10 自带 RNDIS 驱动，电脑上无需安装。板子这边需要内核支持；Ubuntu 以外的 LCKFB 镜像未测试。

## 内核支持 {#kernel-support}

支持 RNDIS 的 LCKFB 内核在 `rockchip_linux_defconfig` 中加了这些选项：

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

LCKFB 为两种板子版本准备了现成文件，在 LCKFB 网盘（[资料下载](../downloads.md)）的 `第06章.【立创·泰山派】系统镜像\【镜像】Ubuntu\USB共享网络的相关文件【RNDIS】` 下：

- `boot.img`：支持 RNDIS 的内核。
- `Tspi_Linux_config.cfg`：烧录工具的配置文件。
- `README.txt`
- `ubuntu20.04_hdmi_20240220_RNDIS_update.img`：支持 RNDIS 的完整 Ubuntu 镜像。

:::note
wiki 正文给出的目录是 `第07章.【立创·泰山派】系统镜像`。而 wiki 自己的网盘截图和资料下载页都把系统镜像放在第 06 章（`第06章`）。
:::

### 2 GB 内存 + 16 GB eMMC 版 {#2-gb-ram-16-gb-emmc-version}

两种方法，任选其一。

**只更新内核。** 下载 `boot.img` 和配置文件。打开瑞芯微开发工具（RKDevTool），让板子进入 Loader 模式。在“下载镜像”页取消所有勾选，只勾选 `boot`（地址 `0x00008000`），路径选择下载的 `boot.img`。勾选“强制按地址写”，点击“执行”。日志最后显示 boot 下载到 100% 即完成。

**整体升级。** 下载 `ubuntu20.04_hdmi_20240220_RNDIS_update.img`，按[安装系统](../getting-started/install-system.md)烧录到 eMMC。

### 1 GB 内存无 eMMC 版 {#1-gb-ram-no-emmc-version}

只能重新制作 TF 卡。下载 `ubuntu20.04_hdmi_20240220_RNDIS_update.img`，按[安装系统](../getting-started/install-system.md)制作 TF 启动卡。

## 在电脑上共享网络 {#share-the-pc-connection}

在 Windows 10 电脑上：

1. 打开 `控制面板\网络和 Internet\网络连接`。
2. 找到描述以 `Remote NDIS` 开头的网卡。名称因电脑而异（wiki 中是“以太网 3”）。
3. 打开能上网的那块网卡的属性，进入“共享”页，勾选“允许其他网络用户通过此计算机的 Internet 连接来连接”，家庭网络连接选择 Remote NDIS 网卡，点击“确定”。

## 配置 Ubuntu {#configure-ubuntu}

在板子上打开终端。wiki 用 MobaXterm 连接串口，波特率 1500000（见[调试串口](../getting-started/interfaces/debug-uart.md)）。

确认存在 `usb0` 网络接口：

```
sudo ifconfig -a
```

存在的话，通过 DHCP 获取地址，无需手动设置 IP：

```
sudo dhclient usb0
```

## 测试网络 {#test-the-connection}

### 电脑 ping 板子 {#ping-the-board-from-the-pc}

查看板子分到的 IP，每个人的都不一样：

```
sudo ifconfig
```

wiki 中 `usb0` 分到的是 `192.168.137.162`。在电脑上打开命令提示符（开始菜单搜索 `cmd`），ping 这个地址：

```
ping 192.168.137.162
```

板子有回应。

### 板子 ping 外网 {#ping-the-internet-from-the-board}

在板子终端中：

```
ping www.baidu.com
```

能访问外网即完成。网络通了就可以用 SSH 等工具连接板子。
