---
id: glossary
title: 本站用到的词
sidebar_label: 名词解释
description: eMMC、镜像、引导程序、MaskROM、UEFI、overlay 等词是什么意思，每个一两句话。
---

# 本站用到的词 {#words-used-on-these-pages}

| 词 | 意思 |
|---|---|
| eMMC | 焊在板子上的存储芯片，相当于电脑的硬盘。 |
| microSD 卡、TF 卡 | 同一种小存储卡的两个叫法。 |
| 2+16、1+0、0+0 | 前面是内存，后面是 eMMC，单位 GB。`1+0` 没有 eMMC，`0+0` 连内存也没有。 |
| 镜像 | 装着整个系统的一个文件。要用工具写进去，直接复制到卡里没有用。 |
| 写入、烧录 | 把镜像放进 eMMC 或卡里，原来的内容会被覆盖。 |
| 原厂镜像 | 立创开发板（LCKFB）发布的系统：Android、Debian、Ubuntu、Buildroot。 |
| Armbian | Armbian 社区做的 Debian/Ubuntu 系统，支持很多开发板。 |
| 引导程序、U-Boot | 上电后最先运行的小程序，由它加载系统。Armbian 自带 U-Boot。 |
| UEFI 固件 | 另一种引导程序，让板子像电脑一样有设置界面和启动菜单。装 Windows 必须有它。 |
| MaskROM 模式 | 板子停下来等电脑通过 USB 写入。它做在芯片里，不管 eMMC 上有什么都能进。这时屏幕是黑的。 |
| Loader 模式 | 用途差不多，但靠 eMMC 上的引导程序提供。没有能用的原厂引导程序时，改用 MaskROM 模式。 |
| RKDevTool | 瑞芯微的 Windows 工具，通过 USB 烧录原厂镜像。 |
| Maskrom Studio | 社区做的桌面应用，通过 USB 写入 Armbian、UEFI 固件和 Windows。 |
| 内核 vendor、current、edge | 内核是 Linux 系统的核心。`vendor` 是瑞芯微的，`current` 和 `edge` 是标准 Linux 内核，`edge` 更新一些。 |
| 设备树、overlay | 设备树是内核启动时读的硬件清单，overlay 往里面加一样东西，比如一块屏幕。 |
| HDMI、DSI、eDP | 接屏幕的几种接口。HDMI 接普通显示器，DSI 和 eDP 用扁平排线接裸屏。 |
| NPU | 芯片里专门跑 AI 模型的部分。 |
| 串口 | 用三根线连出来的文字界面，不接屏幕也能看到板子从上电起在做什么。 |
| 数据线 | 能传数据的 USB 线。有些 USB-C 线只能充电，用它连接，电脑上什么都不会出现。 |
