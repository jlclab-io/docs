---
title: TaishanPi 1M 配件
sidebar_label: 配件
description: JLCLab TaishanPi 1M 的官方屏幕、扩展板和排线，附 LCSC 编号。
---

import Accessory from '@site/src/components/Accessory';

# TaishanPi 1M 配件 {#taishanpi-1m-accessories}

JLCLab TaishanPi 1M 的官方配件。这些配件在这块板上都没有公开的 Armbian 测试结果。
编号链接到 LCSC 商品页。

## 屏幕 {#screens}

<Accessory
  photo={require('@site/static/img/accessories/screen-10-1in-c41409463.webp').default}
  alt="10.1 寸 MIPI DSI 触摸屏"
  code="C41409463">

- 10.1 寸 LCD，800 x 1280，RGB888，250 cd/m²；驱动芯片 ILI9881C
- Goodix GT9271 五点电容触摸
- 4 lane MIPI DSI，0.3 mm 间距 31-pin FPC，另有一根 6-pin 触摸排线
- 同一块屏在 [TaishanPi 3M](../taishanpi-3m/accessories.md#screens) 上也能用

</Accessory>

<Accessory
  photo={require('@site/static/img/accessories/screen-3-1in-c42388916.webp').default}
  alt="3.1 寸 MIPI 屏"
  code="C42388916">

3.1 寸屏，配 75.3 x 43.4 mm 的扩展板，接板子的 31-pin MIPI 和 6-pin 触摸接口。
扩展板上还带有给泰山派用的麦克风和喇叭接口。

</Accessory>

## 扩展板和排线 {#expansion-boards-and-cables}

<Accessory
  photo={require('@site/static/img/accessories/exp-4g-hub-c22440611.webp').default}
  alt="4G HUB 2.0 以太网扩展板"
  code="C22440611">

接在板子背面 39-pin 接口上的扩展板。LCKFB wiki 上的说明见
[4G HUB2.0 ET100 HS 扩展板](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/4g-hub2-0-et100-hs-expansion-board/)。

</Accessory>

<Accessory
  code="C54900253">

39-pin FPC 排线，0.3 mm 间距，20 mm 长，用于 39-pin 扩展接口（据型号名）。

</Accessory>

<Accessory
  photo={require('@site/static/img/accessories/audio-board-c20598942.webp').default}
  alt="LCKFB-TSPI-AUDIO-BOARD-A"
  code="C20598942">

泰山派用的音频板；商品页没有更多说明。

</Accessory>

<Accessory name="4 寸 MIPI 屏幕转接板">

社区设计的转接板，用于 4 寸 400 x 960 长条屏，见[下文](#4-inch-mipi-screen-adapter-board)。
TODO(source needed)：LCSC 编号。

</Accessory>

LCKFB 还在[开源硬件页面](https://wiki.lckfb.com/zh-hans/tspi-rk3566/open-source-hardware/)开源了电源模块和音频模块的设计。

## 4G HUB 2.0 扩展板 {#4g-hub-20-expansion-board}

来源：LCKFB wiki
[【底部39脚】4G_HUB2.0_ET100_HS扩展板](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/4g-hub2-0-et100-hs-expansion-board/)。
适用于：LCKFB 官方镜像（Buildroot、Ubuntu、Debian、Android）。未在 Armbian 上公开测试。

接在背面 39-pin 接口上的这块扩展板需要更新内核才能用：新内核加入了网口自动延时和 USB HUB 供电使能。

1. 从[资料下载](./downloads.md)的 `06章.【立创-泰山派】系统镜像` 文件夹下载 LCKFB 镜像
   （Buildroot、Ubuntu、Debian 或 Android）并烧录（见[安装系统](./getting-started/install-system.md)）。
   板子上已经有镜像的可以跳过。
2. 单独烧录新的 `boot.img`，方法见 [Linux SDK 编译](./low-level-dev/linux-sdk.md)里单独下载 kernel 的部分。
3. 补丁和 `boot.img` 在下载中心的 `第09章.【立创-泰山派】项目案例` -> `【底部扩展板】项目资料` ->
   `【底部39脚】4G_HUB2.0_ET100_HS扩展板` 文件夹里，按自己的系统选择。

这块扩展板的设计文件已开源（见[开源硬件](./hardware/open-source-hardware.md)）。

## 4 寸 MIPI 屏幕转接板 {#4-inch-mipi-screen-adapter-board}

来源：LCKFB wiki（社区用户 flyn 贡献）
[MIPI 4寸长屏转接板](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/mipi-4inch-long-screen-adapter-board.html)。
适用于：LCKFB 官方 Android 镜像。未在 Armbian 上公开测试。

![TaishanPi 1M 通过转接板点亮 4 寸长条屏](/img/taishanpi-1m/accessories/mipi-4inch-adapter.webp)

转接板把 H0400S001 屏（4 寸 400 x 960 长条屏）接到板子的 MIPI DSI 接口。PCB 工程名和资料文件夹名：`H0400S001`。

| 项目 | 参数 |
|---|---|
| 尺寸 | 4 寸 |
| 模组外形 | 42.9 (H) x 102.08 (V) x 1.58 (T) mm |
| 接口 | MIPI，或 RGB + 3 线 SPI |
| 背光最大电流 | 20 mA |

wiki 给出了屏幕的淘宝链接（[m.tb.cn](https://m.tb.cn/h.5wJOMMEK7vNvDyQ?tk=4MmhWndtVTB)）。这个链接卖的是
S002 版本（RGB 接口，需 SPI 初始化，带触摸）；项目用的是引出 MIPI 接口的 S001，下单时找卖家要 S001。

嘉立创 EDA 专业版工程在[资料下载](./downloads.md)的 `第03章.【立创·泰山派】文档手册` -> `【共建】文档附件` ->
`【共建】MIPI 4寸长屏转接板` -> `ProDocument_H0400S001_2024-04-08.epro`
（见[打开工程文件](./hardware/open-source-hardware.md#opening-the-project-files)）。

### 编译内核 {#build-the-kernel}

把 `tspi-rk3566-dsi-v10.dtsi` 拷到 Android SDK 的 `android\kernel\arch\arm64\boot\dts\rockchip`
目录下（注意备份），然后执行：

```bash
zf@zf-VirtualBox:~/tspi/android$ cd kernel
zf@zf-VirtualBox:~/tspi/android/kernel$ make ARCH=arm64 BOOT_IMG=../rockdev/Image-rk3566_tspi/boot.img tspi-rk3566-user-v10.img -j18
```

生成的镜像是 `android\kernel\boot.img`。

### 烧录 boot 镜像 {#write-the-boot-image}

1. 打开 `RKDevTool_Release_v2.92`，导入配置文件 `Android_Tspi_Kernel.cfg`（和工程文件在同一个文件夹）。
2. 只勾选 Boot，选择该文件夹里的 `boot.img`。
3. 让板子进入 [Loader 模式](./getting-started/maskrom.md#loader-mode)，执行升级。

## 摄像头 {#cameras}

LCKFB 的常见问题里提到了 OV5695 MIPI 摄像头，推荐的摄像头链接在其 Android 使用指南里。

TODO(source needed)：官方摄像头模组的 LCSC 编号。
