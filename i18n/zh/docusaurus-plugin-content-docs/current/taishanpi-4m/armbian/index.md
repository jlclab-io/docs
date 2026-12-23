---
title: TaishanPi 4M 上的 Armbian
sidebar_label: Armbian
description: JLCLab TaishanPi 4M 的 Armbian 情况，以及 LCKFB 自己的镜像。
---

# TaishanPi 4M 上的 Armbian {#armbian-on-the-taishanpi-4m}

import {ArmbianAvailability} from '@site/src/components/Generated';

<ArmbianAvailability soc="rk3588" name="TaishanPi 4M" downloads="https://github.com/armbian/community/releases" />

文件名里带 `Lckfb-taishanpi-4m`。社区镜像是自动构建的预发布版。测试过的内容见
[加入这块板的 PR](https://github.com/armbian/build/pull/11762)：vendor 内核，装在 eMMC 上。

LCKFB 自己的 Android 14、Buildroot、Debian 12 和 Ubuntu 24 镜像在这块板的
[资料下载中心](https://pan.baidu.com/s/1rN2OXfdXVl_FwvmPJ2Dfaw?pwd=LJPI)（提取码 `LJPI`）。
