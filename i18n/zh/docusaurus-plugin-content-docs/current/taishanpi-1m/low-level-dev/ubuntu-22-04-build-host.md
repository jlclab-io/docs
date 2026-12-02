---
title: Ubuntu 22.04 编译主机
sidebar_label: Ubuntu 22.04 编译主机
description: 社区共建：在 Ubuntu 22.04（而不是 18.04）上编译 TaishanPi 1M 的 Android 11 和 Linux SDK 的注意事项。
---

# Ubuntu 22.04 编译主机 {#ubuntu-2204-build-host}

适用于：LCKFB Android 11 与 Linux（4.19 内核）SDK，Ubuntu 22.04 电脑（编译主机）。来源：LCKFB wiki [【共建】Ubuntu 22.04LTS编译](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-ubuntu-22-04-lts-compile.html)。由 Petercode 贡献到 LCKFB wiki。

JLCLab TaishanPi 1M 的 [Android SDK](./android-sdk.md) 和 [Linux SDK](./linux-sdk.md) 页面使用 Ubuntu 18.04，而 18.04 已停止支持。本页介绍在 Ubuntu 22.04 上编译：它对近几年新电脑的驱动支持更好，遇到编译问题也更容易搜到答案。

## 内存与交换空间 {#memory-and-swap}

- 内存至少 16 GB。虚拟机的性能比实体机差很多；电脑只有 16 GB 时再跑虚拟机可能不够，因为 Windows 本身也占内存。
- 编译 Android 前务必加大 Ubuntu 的交换空间。16 GB 内存时默认的 2 GB 不够，调到 8 GB 或 16 GB。调整方法见 [8 GB 内存编译 Android](./android-build-8gb-ram.md)。

## Android 编译命令 {#android-build-command}

不要照搬 SDK 页面的命令，要理解每一步的含义。编译 Android 时可以用下面的写法使用全部 CPU 线程（`echo $(nproc)` 可看到线程数）：

```
cd u-boot && ./make.sh rk3566 && cd ../kernel && make clean && make distclean && make ARCH=arm64 tspi_defconfig rk356x_evb.config android-11.config && make ARCH=arm64 tspi-rk3566-user-v10.img -j$(nproc) && cd .. && source build/envsetup.sh && lunch rk3566_tspi-userdebug && make installclean -j$(nproc) && make -j$(nproc) && ./mkimage.sh
```

## Python {#python}

问题主要集中在 Python 版本上。在 18.04 上 `sudo apt install python` 安装的是 Python 2.7；在 22.04 上 `python` 默认指向 `python3`。Python 2 已于 2020-01-01 停止维护。

适用于 22.04 的 Android 编译依赖：

```
#安卓编译 环境安装
sudo apt install -y git python2.7 make openjdk-8-jdk git-core gnupg flex bison gperf build-essential zip curl zlib1g-dev libgl1-mesa-dev gcc-multilib g++-multilib libc6-dev-i386 lib32ncurses5-dev x11proto-core-dev libx11-dev lib32z1-dev libxml2-utils xsltproc unzip python2.7 bc imagemagick ccache schedtool libssl-dev libncurses5-dev clang
```

先装好 Android 的编译环境，Linux SDK 页面的命令就可以直接使用。

- 如果 repo 检出失败，按 SDK 页面的方法用 `update-alternatives` 切换 Python（wiki 写的是 Python 2.6）。
- Android SDK 中用 repo 切换分支时可能出现以下错误：

  ```
  peter@peter-Redmi-G-2022:~/tspi/android$ repo forall -c "git checkout lckfb-tspi-v1.0.0"
  ...
    File "/home/peter/tspi/android/.repo/repo/subcmds/help.py", line 19, in <module>
      from formatter import AbstractFormatter, DumbWriter
  ModuleNotFoundError: No module named 'formatter'
  ```

  `formatter` 模块从 Python 3.4 起已被废弃，手动切换到旧版 Python 也无效。按[这篇文章](https://blog.csdn.net/qq_33544860/article/details/135284097)修改 `.repo/repo/subcmds/help.py`，或使用厂商网盘中的 `help.py`（见[下载](../downloads.md)）：`百度网盘（立创·泰山派开发板资料）` -> `第03章.【立创·泰山派】文档手册` -> `【共建】文档附件` -> `【共建】Ubuntu 22.04LTS编译`。

## Linux 编译时 mksquashfs 报错 {#linux-build-error-in-mksquashfs}

编译 Linux 时可能遇到 mksquashfs 的多重定义错误（见[这篇文章](https://blog.csdn.net/weixin_37933648/article/details/131461406)）。在报错提示的目录中打开 `mksquashfs.h`，在第 136 行报错所指的声明前加上 `extern`。

## 视频 {#video}

朗朗上口有上头的视频讲解：[Bilibili BV1mx4y187XT](https://www.bilibili.com/video/BV1mx4y187XT/)。
