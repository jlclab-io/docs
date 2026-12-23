---
title: TaishanPi 1M 常见问题
sidebar_label: 常见问题
description: JLCLab TaishanPi 1M 的常见问题。
---

# TaishanPi 1M 常见问题 {#taishanpi-1m-faq}

故障和处理办法见[故障排除](../troubleshooting.md)。

## 网口在哪？ {#where-is-the-ethernet-port}

JLCLab TaishanPi 1M 板上没有网口。以太网、USB 3.0 和 SATA 都从背面的 39-pin 接口引出，
需要接扩展板（见[接口](./index.md#interfaces)）。

## 排针能接 5 V 信号吗？ {#are-the-header-pins-5-v-tolerant}

不能。LCKFB 提醒 GPIO 输入最高只能 3 V。见[引脚定义](./hardware/index.md#40-pin-header)。

## 串口参数 {#serial-console-settings}

1500000 波特率，8N1（见[硬件资料](./getting-started/interfaces/debug-uart.md)）。

## 板子起不来了怎么救 {#recovering-a-board-that-no-longer-boots}

1. 让板子进入 [MaskROM 模式](./getting-started/maskrom.md#maskrom-mode)，不管 eMMC 上是什么都能进。
2. 重新写一个系统：[Armbian](./getting-started/quick-start.md#armbian-on-the-emmc)
   或[原厂镜像](./getting-started/install-system.md#emmc-over-usb)。

## 能跑 Windows 吗？ {#does-windows-run-on-it}

能，需要先装社区的 UEFI 固件：[步骤](./other-systems/uefi.md#windows-11-on-arm)。

## 开源的 PCB 工程无法保存 {#the-open-source-pcb-project-cannot-be-saved}

LCKFB 习惯在板子设计完成后过滤并锁定工程，防止误操作，做版本归档。在过滤器里全部勾选就可以编辑。
公开的开源工程其他用户没有保存权限，要"另存为"到自己的工程文件夹，再编辑这份副本（见[开源硬件](./hardware/open-source-hardware.md)）。

## Armbian 支持某某功能吗？ {#does-armbian-support-feature-x}

[设备树状态](./armbian/index.md#device-tree-status)列出了 Armbian 各内核启用了哪些功能、是否有驱动，
这是静态分析，不是测试。报告给 Armbian 的硬件实测见[硬件实测](./armbian/index.md#test-status)。

## 官方镜像和 SDK {#vendor-images-and-sdk}

以下解答来自 LCKFB wiki 的[常见问题](https://wiki.lckfb.com/zh-hans/tspi-rk3566/question/)，适用于 LCKFB
官方镜像和 SDK，未在 Armbian 上公开测试。

### 有哪些适配的摄像头？ {#which-cameras-fit-the-board}

LCKFB 在 [Android 使用文档](./other-systems/android/index.md)的摄像头章节推荐了摄像头模组，其中有 OV5695 MIPI 摄像头。

### Ubuntu 下 OV5695 画面发绿 {#the-ov5695-picture-is-green-under-ubuntu}

Ubuntu 镜像里摄像头的 IQ 文件没有生效。从[资料下载](./downloads.md)的
`第11章.【立创·泰山派】常见问题` -> `ubuntu系统摄像头发绿` 文件夹下载 `camera_engine_rkaiq_rk3566.deb`，
拷到板子上安装：

```bash
adb push camera_engine_rkaiq_rk3566.deb /
```

```bash
dpkg -i camera_engine_rkaiq_rk3566.deb
```

```bash
reboot
```

### Ubuntu 下 OV5695 录像卡顿 {#the-ov5695-video-stutters-under-ubuntu}

录像时大约每秒 2 帧。原厂解决办法是修改 `etc/profile.d/gst.sh`，只保留其中一行，这一行在 wiki 上只有截图，
见 [wiki 原文](https://wiki.lckfb.com/zh-hans/tspi-rk3566/question/)。改完后重启。

### 烧录工具提示 Boot 超过 Flash 大小 {#the-flashing-tool-says-the-boot-image-exceeds-the-flash-size}

单独烧录 boot 时要勾选"强制按地址写"。

### 烧录时提示设备类型不匹配并停止 {#the-flashing-tool-reports-a-device-type-mismatch-and-stops}

板子没有进入下载模式，工具看到的还是 ADB 设备。让板子进入 [Loader 模式](./getting-started/maskrom.md#loader-mode)。

### 下载 Boot 失败 {#downloading-the-boot-loader-fails}

见[下载失败时](./getting-started/maskrom.md#when-the-download-fails)。

### Android 下 HDMI 没有声音 {#no-audio-over-hdmi-in-android}

LCKFB 另外提供了带 HDMI 音频输出的 Android 镜像，链接见 [wiki 原文](https://wiki.lckfb.com/zh-hans/tspi-rk3566/question/)。

### Ubuntu 桌面自动登录 {#ubuntu-desktop-log-in-automatically}

创建 `/etc/lightdm/lightdm.conf`：

```bash
sudo vim /etc/lightdm/lightdm.conf
```

写入以下内容：

```ini
[Seat:*]
autologin-guest=false
autologin-user=lckfb
autologin-user-timeout=0
```

`[Seat:*]` 表示配置适用于所有座位，`autologin-guest=false` 禁用访客自动登录，`autologin-user=lckfb`
自动登录用户 `lckfb`，`autologin-user-timeout=0` 表示立即登录。保存后重启：

```bash
sudo reboot
```

### Ubuntu 22.04 编译主机：mksquashfs.h 多重定义 {#ubuntu-22-04-build-host-multiple-definition-errors-in-mksquashfs-h}

由用户 yooyangby 贡献。在 GCC 10 及以上版本的 Ubuntu 编译主机上编译 Buildroot 或 recovery，会报 `mksquashfs.h` 里
`bwriter_buffer` 等"multiple definition"错误。把 `output` 下该文件里的这两个全局变量改成 `extern` 可以解决，
但执行 `build.sh cleanall` 后又会被清掉。长久的办法是改用 GCC/G++ 9 编译（贡献者只试过 9 版本，
可参考[这篇教程](https://www.cnblogs.com/ywb123/p/16660711.html)）。查看可用版本：

```bash
apt-cache policy gcc-*
```

### 编译 Android 时内存报错 {#the-android-build-fails-with-memory-errors}

环境配置正确、日志里又没有明显错误时，多半是编译主机内存不够。

1. 减少编译线程数，例如把 `-j32` 改成 `-j8`。
2. 或者加大 swap 文件。先查看当前大小：

   ```bash
   free -m
   ```

   关闭 swap 文件，调整大小，重新设置并启用：

   ```bash
   sudo swapoff /swapfile
   sudo fallocate -l <new-size> /swapfile
   sudo mkswap /swapfile
   sudo swapon /swapfile
   ```

   LCKFB 给出的参考：内存不超过 4 GB，swap 至少 4 GB；4 到 16 GB，至少 8 GB；16 到 64 GB，至少 16 GB；
   64 到 256 GB，至少 32 GB。内存大于 16 GB 时一般取内存的 0.5 到 1 倍；原厂示例给 128 GB 内存设了
   64 GB swap（`sudo fallocate -l 64G /swapfile`）。

另见[用 8 GB 内存编译 Android](./low-level-dev/android-build-8gb-ram.md)。

### 编译 Android 报 git_info.h 错误 {#the-android-build-fails-with-a-git-info-h-error}

多半是编译机器内存不够。给虚拟机至少分配 16 GB 内存。

### 新板子在 MaskROM 下烧录失败 {#maskrom-writes-fail-on-new-boards}

见[更新 MiniLoaderAll.bin](./low-level-dev/miniloader-update.md)。

### 厂商技术支持 {#vendor-technical-support}

LCKFB 英文 wiki 上的技术支持邮箱是 [jlc_lckfb@163.com](mailto:jlc_lckfb@163.com)，24 个工作小时内回复
（见[帮助与支持](https://wiki.lckfb.com/en/tspi-rk3566/contact-support.html)）。
