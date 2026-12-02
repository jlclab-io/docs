---
title: 编译 Android 11 SDK
sidebar_label: Android SDK
description: 为 TaishanPi 1M 解压并编译 LCKFB Android 11 SDK，并烧录编译结果。
---

# 编译 Android 11 SDK {#build-the-android-11-sdk}

适用于：LCKFB Android 11 SDK，Linux 电脑（编译主机）。来源：LCKFB wiki [Android系统SDK编译](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/android-sdk-compilation.html)。

本页编译 JLCLab TaishanPi 1M 的 LCKFB Android SDK，之后就可以定制自己的镜像。新手可以参考更详细的厂商[训练营教程](https://lceda001.feishu.cn/wiki/CF38wAxs1irt0zkPxOXcWJuCnDd#JoOYdYMCeom4uLxpuD4caKWfnzb)。

## 编译主机 {#build-host}

编译 Android 对电脑要求很高，尤其是内存：内存不够会直接报错，CPU 慢只会让编译更久。wiki 在 Ubuntu 18.04.6 LTS 上编译：

```
NAME="Ubuntu"
VERSION="18.04.6 LTS (Bionic Beaver)"
ID=ubuntu
ID_LIKE=debian
PRETTY_NAME="Ubuntu 18.04.6 LTS"
VERSION_ID="18.04"
HOME_URL="https://www.ubuntu.com/"
SUPPORT_URL="https://help.ubuntu.com/"
BUG_REPORT_URL="https://bugs.launchpad.net/ubuntu/"
PRIVACY_POLICY_URL="https://www.ubuntu.com/legal/terms-and-policies/privacy-policy"
VERSION_CODENAME=bionic
UBUNTU_CODENAME=bionic
```

只有 8 GB 内存的主机请看 [8 GB 内存编译 Android](./android-build-8gb-ram.md)。

## 下载 SDK {#download-the-sdk}

SDK 在厂商网盘（见[下载](../downloads.md)）：`百度网盘` -> `第05章.【立创·泰山派】系统SDK` -> `tspi_android_sdk_xxxxxxxx.tar.gz`。`xxxxxxxx` 为发布日期，目录中始终是最新版本。

把压缩包传到编译主机。路径不能包含中文，且至少需要 250 GB 空间：编译完成后整个 SDK 约 160 GB。

## 解压 SDK {#unpack-the-sdk}

```
tar -zxvf tspi_android_sdk_20230909.tar.gz
```

`-z` 表示 gzip，`-x` 解压，`-v` 显示文件列表，`-f` 指定压缩包。

```
root@lckfb:/home/lckfb_tspi/android11/Release# ls
tspi_android_sdk_20230909  tspi_android_sdk_20230909.tar.gz
```

```
root@lckfb:/home/lckfb_tspi/android11/Release# cd tspi_android_sdk_20230909
```

## SDK 目录 {#sdk-layout}

- `Android.bp`：定义模块的 Blueprint 构建文件。
- `art`：Android 运行时（ART）。
- `bionic`：C 库。
- `bootable`：引导相关代码，如 bootloader 和引导镜像。
- `bootstrap.bash`：启动编译环境的脚本。
- `build`：构建系统的代码和脚本。
- `build.sh`：编译整个系统的脚本。
- `compatibility`、`cts`：兼容性测试套件。
- `development`：开发工具和库。
- `device`：设备和平台相关的代码与配置。
- `external`：第三方库和工具。
- `frameworks`：Android 框架。
- `hardware`：驱动和硬件抽象层（HAL）。
- `javaenv.sh`：设置 Java 环境。
- `kernel`：Linux 内核。
- `libcore`：Java 核心库。
- `libnativehelper`：本地代码与 Java 代码交互的辅助库。
- `makefile`：顶层 Makefile。
- `mkcombinedroot`：创建合并根文件系统。
- `mkimage_ab.sh`：为 A/B 系统创建引导镜像。
- `mkimage.sh`：创建 RK3566 升级镜像。
- `out`：编译输出。
- `packages`：预装应用和服务。
- `pdk`：平台开发工具包。
- `platform_testing`：在设备上运行的测试。
- `prebuilts`：预编译的工具和库。
- `rkbin`：RK3566 所需的瑞芯微二进制文件。
- `RKDocs`：瑞芯微文档。
- `rkst`：瑞芯微工具链相关文件。
- `sdk`：Android SDK 文件。
- `system`：核心系统服务。
- `test`：测试代码和测试框架。
- `tools`：开发工具。
- `toolchain`：交叉编译工具链文件。
- `u-boot`：U-Boot。
- `vendor`：厂商相关的代码和配置。
- `rockdev`：固件输出。

最常修改的目录是 `u-boot`、`kernel`、`vendor`、`system`、`device`、`frameworks` 和 `packages`。

## 安装编译依赖 {#install-build-dependencies}

如果你的环境编译不过，可以改用 [Docker 编译主机](./docker-build-host.md) 并跳过这一步。在 Ubuntu 18.04 上安装（这是一行命令；手动换行时需加 `\`）：

```
apt-get update && apt-get install -y git python make openjdk-8-jdk git-core gnupg flex bison gperf build-essential zip curl zlib1g-dev libgl1-mesa-dev gcc-multilib g++-multilib libc6-dev-i386 lib32ncurses5-dev x11proto-core-dev libx11-dev lib32z1-dev libxml2-utils xsltproc unzip python bc imagemagick ccache schedtool libssl-dev libncursesw5-dbg libncursesw5-dev libncurses5 libncursesw5 libncursesada5-dev libncurses5-dbg libncurses5-dev libncursesada-doc libncursesada5 libncurses-dev libncurses-gst libncurses5-dev clang
```

## 全编译 {#full-build}

在 SDK 根目录执行：

```
root@lckfb:/home/lckfb_tspi/android11/Release/tspi_android_sdk_20230909# cd u-boot && ./make.sh rk3566 && cd ../kernel && make clean && make distclean && make ARCH=arm64 tspi_defconfig rk356x_evb.config android-11.config && make ARCH=arm64 tspi-rk3566-user-v10.img -j16 && cd .. && source build/envsetup.sh && lunch rk3566_tspi-userdebug && make installclean -j16 && make -j16 && ./mkimage.sh
```

各部分的作用：

- `cd u-boot` 和 `./make.sh rk3566`：为 RK3566 编译 U-Boot。
- `cd ../kernel`、`make clean && make distclean`：清理之前的内核编译结果和配置。
- `make ARCH=arm64 tspi_defconfig rk356x_evb.config android-11.config`：以 `tspi_defconfig` 加两个配置片段配置内核。
- `make ARCH=arm64 tspi-rk3566-user-v10.img -j16`：用 16 个线程编译本板的内核镜像。
- `cd ..`、`source build/envsetup.sh`：回到 SDK 根目录，设置 Android 编译环境。
- `lunch rk3566_tspi-userdebug`：选择 TaishanPi 的编译目标。
- `make installclean -j16` 和 `make -j16`：清理之前的输出并编译 Android。
- `./mkimage.sh`：生成升级镜像。

首次编译很慢（wiki 用了 4 个多小时），之后会快很多。大多数失败是主机依赖缺失导致的，请查看日志。如果提示内存不足，降低线程数，例如 `-j8`。

镜像输出到 `rockdev/Image-rk3566_tspi`：

```
root@lckfb:/home/lckfb_tspi/android11/Release/tspi_android_sdk_20230909/rockdev/Image-rk3566_tspi# ls
baseparameter.img  boot.img    dtbo.img           misc.img       pcba_small_misc.img  recovery.img  super.img  vbmeta.img
boot-debug.img     config.cfg  MiniLoaderAll.bin  parameter.txt  pcba_whole_misc.img  resource.img  uboot.img
```

| 镜像 | 内容 | 分区 |
|---|---|---|
| `baseparameter.img` | 显示配置（分辨率和显示效果调节），重启后保持不变，保证开机显示一致 | baseparameter |
| `boot-debug.img` | 与 `boot.img` 类似，user 版本固件烧录后可获得 root 权限 | |
| `boot.img` | Android 启动镜像：ramdisk、内核 `Image`、内核 DTB 和 `resource.img` | boot |
| `config.cfg` | RKDevTool 的配置文件 | 不烧录 |
| `dtbo.img` | 设备树叠加（Android 10 及以上） | dtbo |
| `MiniLoaderAll.bin` | 在 U-Boot 之前运行的 loader：TPL 初始化 DDR 并在 SRAM 中运行；SPL 在 DDR 中运行，加载 `uboot.img` | |
| `misc.img` | BCB（Bootloader Control Block）和 A/B 系统数据；还带有 recovery-wipe 标识，烧录后会进入 recovery（用于 PCBA 测试） | misc |
| `pcba_small_misc.img` | 烧录后进入简易版 PCBA 测试模式，不常用 | |
| `pcba_whole_misc.img` | 烧录后进入完整版 PCBA 测试模式，不常用 | |
| `parameter.txt` | 分区表（分区名、起始和结束地址）；烧录工具读取，不写入 Flash | |
| `recovery.img` | recovery ramdisk、内核、DTB、DTBO 和 `resource.img`；用于修复和升级 | recovery |
| `resource.img` | 瑞芯微资源镜像，包含 logo 和 DTB；打包进 `boot.img` 和 `recovery.img`，不单独烧录 | |
| `super.img` | `odm.img`、`product.img`、`system.img`、`system_ext.img` 和 `vendor.img` | super |
| `uboot.img` | trust 镜像（ARM Trusted Firmware 和 OP-TEE OS）、U-Boot 和 U-Boot DTB | uboot |
| `vbmeta.img` | Android Verified Boot（AVB）校验信息 | |

## 烧录分散镜像 {#flash-the-separate-images}

全编译中的 `./mkimage.sh` 会生成分散镜像。如果只重新编译了内核，需先重新生成 `boot.img`，否则可能无法正常启动：

```
 make ARCH=arm64 tspi_defconfig rk356x_evb.config android-11.config && make ARCH=arm64 tspi-rk3566-user-v10.img -j16
```

然后：

1. 从厂商网盘下载 `Android_All_Config.cfg`（见[下载](../downloads.md)）：`百度网盘` -> `第06章.【立创·泰山派】系统镜像` -> `【镜像】Android` -> `Android_All_Config.cfg`。
2. 在 RKDevTool 中导入该配置。地址和名称都是对的，把每个路径改为你自己的 `SDK/rockdev/Image-rk3566_tspi/` 下的文件。
3. 让板子进入 Loader 模式，点击“执行”。不需要更新的条目可以取消勾选。

RKDevTool 和 Loader 模式见[安装系统](../getting-started/install-system.md)。

## 生成 update.img {#create-updateimg}

以下命令把所有镜像合成一个 `update.img`，LCKFB 在 `第06章.【立创·泰山派】系统镜像` 中发布的就是这种镜像：

```
 ./build.sh -u
 运行命令后会把镜像输出到下列目录：
SDK/rockdev/Image-rk3566_tspi# ls
baseparameter.img  boot.img    dtbo.img           misc.img       pcba_small_misc.img  recovery.img  super.img  update.img #这里
boot-debug.img     config.cfg  MiniLoaderAll.bin  parameter.txt  pcba_whole_misc.img  resource.img  uboot.img  vbmeta.img
```

在 RKDevTool 的“升级固件”页烧录 `update.img`。

## 单独编译 U-Boot {#build-u-boot-alone}

```
cd u-boot && ./make.sh rk3566
```

## 单独编译内核 {#build-the-kernel-alone}

```
make ARCH=arm64 BOOT_IMG=../rockdev/Image-rk3566_tspi/boot.img tspi-rk3566-user-v10.img -j32
```

完成后在 `kernel` 目录生成 `boot.img`。单独烧录 `boot.img` 即可让内核修改生效。

### 只烧录 boot.img {#flash-only-bootimg}

需要板子之前正常烧录过固件，并能进入 Loader 模式（不是 MaskROM 模式）。

1. 在 RKDevTool 中右键导入 wiki 链接的只含 boot 的配置文件（[训练营页面](https://lceda001.feishu.cn/wiki/CF38wAxs1irt0zkPxOXcWJuCnDd#DG41dAUL5o2fzVxtwi7cLdJTn9f)）。只有 Boot 被勾选。
2. 把 Boot 的路径改为 `SDK/kernel/boot.img`，不是 `SDK/rockdev/Image-rk3566_tspi` 下的 `boot.img`。
3. 让板子进入 Loader 模式，点击“执行”。只烧一个镜像几秒钟就完成。单独更新其他镜像也是同样的方法。

## 单独编译 Android {#build-android-alone}

新打开的终端先设置一次环境：

```
 source build/envsetup.sh && lunch rk3566_tspi-userdebug
```

没有特殊情况不要 `make clean`，clean 之后重新编译要很久。修改没有生效时，`installclean` 后再编译：

```
 make installclean -j16 && make -j16
```

也可以单独编译模块，再用 adb 等方式推送到设备上调试：

```
mm：#编译当前目录下的模块，当前目录下要有Android.mk文件
mmm：#编译指定路径下的模块，指定路径下要有Android.mk文件
```

`mm` 编译当前目录下的模块，`mmm` 编译指定路径下的模块，所在目录都需要有 `Android.mk`。
