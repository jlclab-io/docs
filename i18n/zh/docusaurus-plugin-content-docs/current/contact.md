---
id: contact
title: 帮助与联系
description: TaishanPi 硬件与订单、Armbian、UEFI 固件以及本站内容的问题分别找谁。
---

import {ArmbianMaintainer} from '@site/src/components/Generated';

# 帮助与联系 {#help-and-contact}

按问题类型选择渠道。

## 硬件、订单和原厂镜像 {#hardware-orders-and-the-vendor-images}

板子本身的问题由 JLCLab（立创开发板）负责：硬件故障、订单和发货，以及原厂
Android、Debian、Buildroot 镜像。

| 渠道 | 地址 |
|---|---|
| 技术支持邮箱 | [jlc_lckfb@163.com](mailto:jlc_lckfb@163.com)，24 个工作小时内回复 |
| 文档（中英文） | [wiki.lckfb.com](https://wiki.lckfb.com/) |
| 官网（英文） | [openkits.easyeda.com](https://openkits.easyeda.com/) |
| 官网（中文） | [lckfb.com](https://lckfb.com/) |
| 购买 | [立创商城（LCSC）](https://www.lcsc.com/)，见各板的"购买"页 |

## Armbian {#armbian}

| 问题 | 去哪里 |
|---|---|
| 使用 Armbian 的问题 | [Armbian 论坛](https://forum.armbian.com/) |
| 板级支持的 bug | [armbian/build issues](https://github.com/armbian/build/issues) |
| TaishanPi 3M 的 Armbian 维护者 | <ArmbianMaintainer slug="lckfb-taishanpi-3m" /> |
| TaishanPi 1M 的 Armbian 维护者 | <ArmbianMaintainer slug="lckfb-taishanpi" /> |
| TaishanPi 4M 的 Armbian 维护者 | <ArmbianMaintainer slug="lckfb-taishanpi-4m" /> |

没有登记维护者的板子，有问题请到论坛发帖。

## UEFI 固件和 Windows on Arm {#uefi-firmware-and-windows-on-arm-taishanpi-3m}

请到各项目的 issue 区反馈：

- UEFI 固件：[1M](https://github.com/gahingwoo/quartz64_uefi/issues)、[3M](https://github.com/gahingwoo/edk2-rk3576/issues)、[4M](https://github.com/gahingwoo/edk2-rk3588/issues)。
  3M 和 4M 的固件可以导出调试报告，附在 issue 里（[方法](./troubleshooting.md#save-a-log)）。
- Maskrom Studio：[maskrom-studio issues](https://github.com/gahingwoo/maskrom-studio/issues)。
- Windows 驱动：[woa-rockchip issues](https://github.com/gahingwoo/woa-rockchip/issues)。

作者：Ga Hing Woo，[gahingwoo.com](https://gahingwoo.com)，
[gahing@gahingwoo.com](mailto:gahing@gahingwoo.com)。

## 本站 {#this-site}

本站由 GitHub 上的 [jlclab-io](https://github.com/jlclab-io) 组织维护。

页面内容有错或缺：[在 jlclab-io/docs 提 issue](https://github.com/jlclab-io/docs/issues/new/choose)。
每页底部也有"编辑此页"链接。
