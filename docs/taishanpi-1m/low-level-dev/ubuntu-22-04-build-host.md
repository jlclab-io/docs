---
title: Ubuntu 22.04 build host
sidebar_label: Ubuntu 22.04 build host
description: Community notes for building the TaishanPi 1M Android 11 and Linux SDKs on Ubuntu 22.04 instead of 18.04.
---

# Ubuntu 22.04 build host

**Applies to:** LCKFB Android 11 and Linux (kernel 4.19) SDKs on an Ubuntu 22.04 build host · **Source:** [LCKFB wiki: Ubuntu 22.04 LTS compilation](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-ubuntu-22-04-lts-compile.html)

Contributed to the LCKFB wiki by Petercode.

The [Android SDK](./android-sdk.md) and [Linux SDK](./linux-sdk.md) pages for the JLCLab TaishanPi 1M use Ubuntu 18.04, which is out of support. These notes cover building on Ubuntu 22.04, which has better driver support on recent PCs and more answers online for build problems.

## Memory and swap

- 16 GB of RAM is the minimum. A virtual machine is much slower than a physical machine; with 16 GB on the host, a virtual machine may not be enough because Windows itself uses memory.
- For Android, enlarge Ubuntu's swap before building. The default 2 GB is not enough with 16 GB of RAM; use 8 GB or 16 GB. See [Android build with 8 GB of RAM](./android-build-8gb-ram.md) for how to resize swap.

## Android build command

Instead of copying the commands from the SDK page unchanged, understand each step. For Android, this variant uses all CPU threads (`echo $(nproc)` shows how many):

```
cd u-boot && ./make.sh rk3566 && cd ../kernel && make clean && make distclean && make ARCH=arm64 tspi_defconfig rk356x_evb.config android-11.config && make ARCH=arm64 tspi-rk3566-user-v10.img -j$(nproc) && cd .. && source build/envsetup.sh && lunch rk3566_tspi-userdebug && make installclean -j$(nproc) && make -j$(nproc) && ./mkimage.sh
```

## Python

Most problems are about the Python version. On 18.04, `sudo apt install python` installs Python 2.7; on 22.04, `python` points to `python3`. Python 2 reached end of life on 2020-01-01.

Android build dependencies for 22.04:

```
# Android build environment
sudo apt install -y git python2.7 make openjdk-8-jdk git-core gnupg flex bison gperf build-essential zip curl zlib1g-dev libgl1-mesa-dev gcc-multilib g++-multilib libc6-dev-i386 lib32ncurses5-dev x11proto-core-dev libx11-dev lib32z1-dev libxml2-utils xsltproc unzip python2.7 bc imagemagick ccache schedtool libssl-dev libncurses5-dev clang
```

Install the Android environment first; the Linux SDK commands then work as given on the Linux SDK page.

- If the repo checkout fails, switch Python with `update-alternatives` as shown in the SDK pages.
- Switching branches with repo in the Android SDK can fail like this:

  ```
  peter@peter-Redmi-G-2022:~/tspi/android$ repo forall -c "git checkout lckfb-tspi-v1.0.0"
  ...
    File "/home/peter/tspi/android/.repo/repo/subcmds/help.py", line 19, in <module>
      from formatter import AbstractFormatter, DumbWriter
  ModuleNotFoundError: No module named 'formatter'
  ```

  The `formatter` module is deprecated since Python 3.4, and switching to an older Python did not help. Edit `.repo/repo/subcmds/help.py` as described in [this article](https://blog.csdn.net/qq_33544860/article/details/135284097), or use the fixed `help.py` from the vendor cloud drive (see [Downloads](../downloads.md)): `百度网盘（立创·泰山派开发板资料）` -> `第03章.【立创·泰山派】文档手册` -> `【共建】文档附件` -> `【共建】Ubuntu 22.04LTS编译`.

## Linux build error in mksquashfs

The Linux build can fail with multiple-definition errors in mksquashfs (see [this article](https://blog.csdn.net/weixin_37933648/article/details/131461406)). Open `mksquashfs.h` in the directory named in the error and add `extern` in front of the declarations at line 136 that the error names.

## Video

A video walkthrough linked from the wiki page: [Bilibili BV1mx4y187XT](https://www.bilibili.com/video/BV1mx4y187XT/).
