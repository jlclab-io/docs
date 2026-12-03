---
title: 编译 Android 13 SDK
sidebar_label: Android 13 SDK
description: 为 TaishanPi 1M 解压、同步并编译 LCKFB Android 13 SDK（5.10 内核）。
---

# 编译 Android 13 SDK {#build-the-android-13-sdk}

**适用于：** Ubuntu 22.04 编译主机上的 LCKFB Android 13 SDK（5.10 内核） · **来源：** [LCKFB wiki：Android13 SDK编译](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/android-13-sdk-compilation.html)

本页编译 JLCLab TaishanPi 1M 的 LCKFB Android 13 SDK。

## 编译主机 {#build-host}

编译 Android 对电脑要求很高，尤其是内存：内存不够会直接报错，CPU 慢只会让编译更久。wiki 给出的 Android 13 最低配置如下（更低的配置未经测试，可能出现各种奇怪的错误）：

- 32 核 CPU
- 32 GB 内存
- 400 GB 存储空间
- Ubuntu 22.04

wiki 的主机：

```
PRETTY_NAME="Ubuntu 22.04.5 LTS"
NAME="Ubuntu"
VERSION_ID="22.04"
VERSION="22.04.5 LTS (Jammy Jellyfish)"
VERSION_CODENAME=jammy
ID=ubuntu
ID_LIKE=debian
HOME_URL="https://www.ubuntu.com/"
SUPPORT_URL="https://help.ubuntu.com/"
BUG_REPORT_URL="https://bugs.launchpad.net/ubuntu/"
PRIVACY_POLICY_URL="https://www.ubuntu.com/legal/terms-and-policies/privacy-policy"
UBUNTU_CODENAME=jammy
```

## SDK 说明 {#sdk-facts}

- Linux 内核版本：`5.10`
- 设备树：`tspi-rk3566-user-v10-linux`
- 内核配置文件：`rockchip_defconfig` `android-13.config` `rk356x.config`

## 下载 SDK {#download-the-sdk}

SDK 在厂商网盘（见[下载](../downloads.md)）：`百度网盘` -> `第05章.【立创·泰山派】系统SDK` -> `【SDK】Android13` -> `tspi_1m_android13_kernel5.10_sdk_xxxxxxxx`。下载整个文件夹。

压缩包被分成多个分卷（00、01、02……），以适应网盘的单文件大小限制，某个分卷损坏时也只需重新下载该分卷。任何一个分卷损坏都会导致解压失败。

| 文件 | 作用 |
|---|---|
| `README.md` | SDK 介绍：有什么、怎么快速开始、怎么校验 |
| `extract_sdk.sh` | 自动解压脚本：分卷校验、空间检查、合并分卷、解压、文件校验 |
| `rk3566_tspi_1m_android13_sdk_xxxxxxxx.tar.xz.part.xx` | SDK 分卷。解压完成前不要删除。 |
| `file_checksums.sha256` | 解压后文件的校验值，脚本使用。解压完成前不要删除。 |
| `sdk_parts_checksums.sha256` | 分卷的 SHA-256 校验值，脚本使用。解压完成前不要删除。 |
| `sdk_parts_checksums.md5` | 分卷的 MD5 校验值，供手动校验 |

## 解压 SDK {#unpack-the-sdk}

确保磁盘空间足够。在分卷所在文件夹运行 `extract_sdk.sh`。

解压到当前文件夹（不建议）：

```
./extract_sdk.sh
```

解压到指定目录（例如 `./extract_sdk.sh /home/liguoyi/Desktop`）：

```
./extract_sdk.sh <要解压的目录>
```

wiki 解压到上一层目录：

```
./extract_sdk.sh ../
```

脚本会校验所有文件。全部显示 OK 即可安全解压；有文件校验失败时，重新下载对应的分卷。

### 手动解压 {#unpack-by-hand}

不用脚本时，先校验分卷：

```
sha256sum -c sdk_parts_checksums.sha256
```

再合并并解压：

```
# 先合并所有分卷
cat rk3566_tspi_1m_android13_sdk_*.tar.xz.part.* > combined.tar.xz

# 解压
xz -d combined.tar.xz
tar -xf combined.tar

# 根据情况清理SDK压缩包
rm combined.tar
```

`extract_sdk.sh` 随 SDK 提供，源码也在 [wiki 页面](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/android-13-sdk-compilation.html)。它用 `sdk_parts_checksums.sha256` 校验分卷，检查可用空间是否达到压缩包大小的 3 倍，把分卷合并并解压到目标目录（默认 `./extracted_sdk`），再用 `file_checksums.sha256` 校验结果。

## 用脚本同步源码 {#sync-the-sources-with-the-script}

解压出来的是隐藏的 `.repo` 目录（用 `ls -all` 查看）。所有源码都记录在其中，由 repo 管理，需要同步出来。

wiki 提供了 `tspi-sdk-init.sh`：它会配置 APT 软件源，安装编译本 SDK 所需的全部工具和依赖，完成系统配置、检查环境并同步 SDK。脚本运行无错后即可直接开始编译。

```
# 创建编辑脚本，将 tspi-sdk-init.sh 脚本源码复制到其中
nano tspi-sdk-init.sh
# 给脚本添加执行权限
chmod +x tspi-sdk-init.sh
#执行脚本
sudo ./tspi-sdk-init.sh
```

脚本源码在 [wiki 页面](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/android-13-sdk-compilation.html)的“脚本方法同步 SDK 源码”一节，复制到文件中，加上执行权限，在 SDK 目录中用 `sudo` 运行。脚本会检查系统是否为 x86_64 上的 Ubuntu 22.04 以及磁盘空间是否足够，把 APT 源切换到 CERNET 镜像，安装编译所需软件包，从源码编译安装 live-build，启用 QEMU aarch64 binfmt 支持，把时区设为 Asia/Shanghai，最后询问是否执行 `.repo/repo/repo sync -l`，并把文件归还给当前用户。

## 手动同步源码 {#sync-the-sources-by-hand}

repo 需要 git 和 Python：

```
sudo apt-get update
```

```
sudo apt-get install git -y
```

```
sudo apt install repo -y
```

```
sudo apt-get install python2.7
```

```
sudo apt-get install python3
```

注册两个 Python 版本：

```
 # python2.7
 sudo update-alternatives --install /usr/bin/python python /usr/bin/python2.7 1
 # python3.6
 sudo update-alternatives --install /usr/bin/python python /usr/bin/python3.6 2
```

```
sudo update-alternatives --config python
```

选择 Python 2.7：

```
$ sudo update-alternatives --config python
There are 2 choices for the alternative python (providing /usr/bin/python).

  Selection    Path                Priority   Status
------------------------------------------------------------
* 0            /usr/bin/python3.6   2         auto mode
  1            /usr/bin/python2.7   1         manual mode
  2            /usr/bin/python3.6   2         manual mode

Press <enter> to keep the current choice[*], or type selection number: 1
```

同步：

```
.repo/repo/repo sync -l -j88
```

失败时改用 Python 3 执行：`python3 .repo/repo/repo sync -l -j88`

## 安装编译依赖 {#install-build-dependencies}

```
sudo apt-get update && sudo apt-get install -y git python make openjdk-8-jdk git-core gnupg flex bison gperf build-essential zip curl zlib1g-dev libgl1-mesa-dev gcc-multilib g++-multilib libc6-dev-i386 lib32ncurses5-dev x11proto-core-dev libx11-dev lib32z1-dev libxml2-utils xsltproc unzip python bc imagemagick ccache schedtool libssl-dev libncursesw5-dbg libncursesw5-dev libncurses5 libncursesw5 libncursesada5-dev libncurses5-dbg libncurses5-dev libncursesada-doc libncursesada5 libncurses-dev libncurses-gst libncurses5-dev clang
```

## 编译镜像 {#build-the-image}

SDK 根目录：

```
liguoyi@wucaicheng-X99:~/EX_DISK_2T/tspi-1m-android13-sdk/rk3566_tspi_1m_android13_sdk$ ls
Android.bp  bootable        BUILD     dalvik       device      hardware    kernel-5.10      mkcombinedroot  packages          prebuilts           RKDocs   sdk     toolchain  vendor
art         bootstrap.bash  build.sh  developers   external    javaenv.sh  libcore          mkimage_ab.sh   pdk               restore_patches.sh  rkst     system  tools      WORKSPACE
bionic      build           cts       development  frameworks  kernel      libnativehelper  mkimage.sh      platform_testing  rkbin               RKTools  test    u-boot
```

### 1. 设置环境变量 {#1-set-up-the-environment}

```
source build/envsetup.sh
```

该脚本把 Android 编译工具和函数加载到当前 Shell，设置 `PATH`、`TARGET_PRODUCT` 等变量，并提供 `lunch`、`mm` 等命令。每打开一个新终端都要先执行。

### 2. 选择编译目标 {#2-select-the-target}

```
lunch rk3566_tspi_1m-userdebug
```

- `rk3566_tspi_1m-userdebug`：适用于 TaishanPi 1M 加扩展底板的 Android 13，设备树 `tspi-rk3566-user-v10-linux.dts`，userdebug 版本，开发调试用（镜像较大）。
- `rk3566_tspi_1m-user`：硬件和设备树相同，user 版本，量产用（镜像略小）。

### 3. 编译 {#3-build}

```
./build.sh -AUCKu -J$(nproc)
```

- `-U`：编译 U-Boot
- `-K`：编译内核
- `-A`：编译 Android
- `-u`：生成 `update.img`
- `-p`：编译 packages 并安装到镜像中
- `-J`：并行任务数，`$(nproc)` 使用主机全部线程

其他选项：`-C` 用 Clang 编译内核，`-o` 生成 OTA 包，`-v` 编译 `user` 或 `userdebug` 版 Android，`-d` 内核设备树名，`-V` 版本号，`-S` spl-new。

```
liguoyi@wucaicheng-X99:~/EX_DISK_2T/tspi-1m-android13-sdk/rk3566_tspi_1m_android13_sdk$ ./build.sh --help
./build.sh: illegal option -- -
USAGE: [-U] [-CK] [-A] [-p] [-o] [-u] [-v VERSION_NAME]
No ARGS means use default build option
WHERE: -U = build uboot
       -C = build kernel with Clang
       -K = build kernel
       -A = build android
       -p = will build packaging in IMAGE
       -o = build OTA package
       -u = build update.img
       -v = build android with 'user' or 'userdebug'
       -d = huild kernel dts name
       -V = build version
       -J = build jobs
```

### 4. 编译结果 {#4-result}

`update.img` 位于 SDK 的 `rockdev/` 目录。烧录方法见[安装系统](../getting-started/install-system.md)。
