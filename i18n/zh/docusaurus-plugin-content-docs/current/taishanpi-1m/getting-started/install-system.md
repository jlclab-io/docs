---
title: 给 TaishanPi 1M 安装系统
sidebar_label: 安装系统
description: 在 Windows、macOS 或 Linux 上，通过 USB-C 把原厂镜像烧进 JLCLab TaishanPi 1M 的 eMMC，或写入 microSD 卡。
---

# 安装系统 {#installing-a-system}

**适用于：** 原厂镜像（Buildroot、Ubuntu、Debian、Android）；Armbian 见[快速上手](./quick-start.md) · **来源：** [LCKFB wiki：镜像烧录教程](https://wiki.lckfb.com/zh-hans/tspi-rk3566/img-download/img-download.html)

JLCLab TaishanPi 1M 可以从 eMMC 或 microSD 卡启动。带 eMMC 的版本（例如 2 GB 内存 + 16 GB eMMC）
通常通过 USB 烧录；不带 eMMC 的版本（1 GB 内存 + 0 GB）从 microSD 卡启动。
社区 UEFI 固件的写入方法不同，见 [UEFI 固件](../other-systems/uefi.md#install-the-firmware)。

## 准备工作 {#what-you-need}

- 一台 Windows 10 电脑。原厂 Windows 步骤是在 Windows 10 上写的；
  Linux 或 macOS 电脑可以用 Maskrom Studio 把镜像写进 eMMC，见[**刷入 update.img**](../../troubleshooting.md#factory-system)；
  原厂的 macOS 和 Linux 工具见文末。
- 一根支持数据传输的 USB-C 线，不能是只能充电的线。
- [资料下载中心](../downloads.md)的 `第07章.【立创·泰山派】开发工具` 文件夹里的：Rockchip USB 驱动（DriverAssitant）、
  烧录工具 RKDevTool，以及做 microSD 卡用的 SDDiskTool，都是 zip 压缩包。
- 系统镜像，在下载中心的 `第06章.【立创·泰山派】系统镜像` 文件夹里。

LCKFB 对 Rockchip 工具的建议：用 Windows 10；安装路径里不要有中文和特殊字符；microSD 卡和读卡器
尽量用好的，他们测试时劣质读卡器容易导致蓝屏和软件闪退。

## 通过 USB 烧录 eMMC {#emmc-over-usb}

### 安装驱动 {#install-the-driver}

1. 解压 DriverAssitant 压缩包。
2. 运行 `DriverInstall.exe`，Windows 要求时给管理员权限。
3. 以前装过驱动的，先卸载旧驱动再安装。弹出安装成功的提示即可。

没有驱动，烧录工具识别不到板子。

### 安装烧录工具 {#install-the-flashing-tool}

解压 RKDevTool 压缩包，运行其中的 `RKDevTool_Release` 程序，不需要安装。

### 烧录镜像 {#write-the-image}

1. 用 USB-C 线连接板子和电脑。
2. 让板子进入 [Loader 模式](./maskrom.md#loader-mode)：按住 REC，按一下 RST 再松开，
   工具提示发现 LOADER 设备后松开 REC。引导程序已损坏的板子要用 [MaskROM 模式](./maskrom.md#maskrom-mode)。
3. 在工具的"升级固件"页点"固件"按钮，选择镜像（`update.img`）。
4. 点"升级"。右侧日志显示进度，烧录需要一段时间，日志提示完成之前不要拔线。
5. 接上屏幕，改用电源适配器给板子供电。USB 口旁边的灯开始闪，系统随后启动。没有的话，看[故障排除](../../troubleshooting.md#does-not-start)。

## microSD 卡 {#microsd-card}

安装 SDDiskTool：解压压缩包后以管理员身份运行 `SD_Firmware_Tool.exe`。

### 从 microSD 卡启动 {#boot-from-a-microsd-card}

适用于不带 eMMC 的版本。Android 镜像不支持从 microSD 启动。

1. 在 `SD_Firmware_Tool.exe` 里选中卡，勾选"SD 启动"，选择镜像。
2. 开始制作。镜像较大，需要一段时间，完成后弹窗提示成功。
3. 之后电脑上会出现很多新盘符，对应卡上的各个分区。

:::warning
第二次制作启动卡时，一定要等这些盘符全部加载完再打开制作工具。LCKFB 提醒，否则电脑非常容易蓝屏。
操作前先保存好自己的资料。
:::

### 用 microSD 卡升级 eMMC {#update-the-emmc-from-a-microsd-card}

适用于带 eMMC 的版本，LCKFB 更推荐用 USB 烧录。

1. 在 `SD_Firmware_Tool.exe` 里勾选"固件升级"，选择镜像。
2. 点"开始创建"。完成后弹窗提示成功，卡里会出现升级文件；否则检查选项后重做。
3. 安全弹出卡，插到板子上，复位板子。板子会把镜像写进 eMMC，需要一段时间。

原厂常见问题里也推荐用这张卡救回烧了自己编译的镜像后 USB 烧不进去的板子。

## macOS {#macos}

工具：下载中心同一文件夹里的 macOS 版 `upgrade_tool` 压缩包。

1. 解压到任意目录。
2. 按住 Control 打开一次 `upgrade_tool`，防止 macOS 拦截这个未签名的程序。
3. 在终端里执行：

   ```bash
   cd <unpacked upgrade_tool folder>
   chmod +x upgrade_tool
   ```

4. 用工具的 `uf` 命令加上镜像路径执行烧录，把镜像文件拖进终端窗口即可自动填入路径。

板子需处于 Loader 或 MaskROM 模式。

## Linux {#linux}

工具：下载中心同一文件夹里的 Linux 版升级工具压缩包（`Linux_Upgrade_Tool`）。wiki 没有给出具体步骤。
