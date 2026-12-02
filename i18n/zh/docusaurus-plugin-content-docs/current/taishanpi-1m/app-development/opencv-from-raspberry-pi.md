---
title: 树莓派系统与 OpenCV
sidebar_label: 树莓派系统与 OpenCV
description: 把社区移植的树莓派系统烧录到 TaishanPi 1M，并在上面安装 OpenCV。
---

# 树莓派系统与 OpenCV {#raspberry-pi-os-and-opencv}

适用于：社区移植到 JLCLab TaishanPi 1M 的树莓派系统，在 Linux PC（wiki 中为 Ubuntu 22.04）上烧录。未在 Armbian 上公开测试。来源：LCKFB wiki [移植树莓派系统跑opencv](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-porting-raspberrypi-to-opencv.html)。

由 春初陳陳 贡献到 LCKFB wiki，资料和方法来自 B 站 UP 主 搞linux的旺仔。

PC 必须运行 Linux（虚拟机也可以）。

## 资料下载 {#download}

百度网盘：[https://pan.baidu.com/s/1cgUFYpFr3KWQicozyP-d1g?pwd=97eq](https://pan.baidu.com/s/1cgUFYpFr3KWQicozyP-d1g?pwd=97eq)，提取码 `97eq`。

## 解压资料包 {#unpack-the-files}

```
tar -zxvf jlc-rk3566-raspi.tar.gz
```

解压后有 `image` 文件夹（本次烧录需要的全部文件）和 `kernel` 文件夹（源码）。`image` 中有 5 个文件，包括 `upgrade_tool`、`rootfs.img`、`boot.img` 和 README。README 中只有三条命令，`upgrade_tool` 的启动方式可能因系统而异：

- `sudo ./upgrade_tool pl` 显示分区，记下 `rootfs` 的起始 LBA（wiki 中为 `0x00058000`）。
- `sudo ./upgrade_tool wl 0x00058000 rootfs.img` 烧录树莓派根文件系统。
- `sudo ./upgrade_tool DI -b boot.img` 烧录内核。

## 烧录 {#flash}

用数据线把 TaishanPi 1M 连到 PC，执行 `sudo ./upgrade_tool pl`。如果显示：

**No found any rockusb device,please plug device in!**

说明板子没有进入 LOADER 模式。按住 REC，按一下 RST，再松开 REC。重新执行命令，直到列出分区：

```
NO LBA Size Name
01 0x00004000 0x00002000 uboot
02 0x00006000 0x00002000 misc
03 0x00008000 0x00020000 boot
04 0x00028000 0x00020000 recovery
05 0x00048000 0x00010000 backup
06 0x00058000 0x00c00000 rootfs
07 0x00c58000 0x00040000 oem
08 0x00c98000 0x01086fc0 userdata
```

然后烧录根文件系统和内核：

- `sudo ./upgrade_tool wl 0x00058000 rootfs.img`
- `sudo ./upgrade_tool DI -b boot.img`

烧录完成后重启板子，就能看到树莓派系统的初始化界面。

:::warning
在树莓派系统的配置页面不要联网，不要更新。
:::

## 打开 SSH、VNC 和串口 {#enable-ssh-vnc-and-serial-port}

接上显示器，在板上终端执行 `sudo raspi-config`，在 Interface Options 中打开 SSH、VNC 和 Serial Port。Serial Port 第一个页面选 No，第二个页面选 Yes。

之后就可以通过 SSH 和 VNC 操作板子。这个版本的 VNC 没有激活许可证，需要自行获取许可证。

## 安装 OpenCV {#install-opencv}

通过 SSH 或 VNC，在板上终端执行：

- `sudo apt-get install aptitude`
- `sudo apt-get install python3-pip`
- 运行 `python3` 查看版本，然后按 `Ctrl+Z` 挂起。
- `sudo apt-get install python3-opencv`

查看版本：运行 `python3`，输入 `import cv2`，再输入 `cv2.__version__`。wiki 中为 4.5.1。

## 注意事项 {#notes}

- 使用 USB 摄像头时，用 `ls -al /dev/ | grep video` 查看编号。wiki 中为 9，所以初始化摄像头用 `cap = cv2.VideoCapture(9)`。
- 应用使用的串口固定为 `/dev/ttyS3`（UART3，TX、RX 在 40 针排针的第 8、10 脚）。UART1 用作调试串口。
- 不要用 Rockchip 的 Windows 烧录工具，它会报错说包不能用。
