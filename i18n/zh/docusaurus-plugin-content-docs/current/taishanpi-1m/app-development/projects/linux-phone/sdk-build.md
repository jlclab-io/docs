---
title: SDK 编译
sidebar_label: SDK 编译
description: 下载、同步并编译 TaishanPi 1M 的 LCKFB Linux SDK 与 Android 11 SDK（repo 版本），烧录固件，并单独编译驱动模块。
---

# SDK 编译 {#sdk-build}

适用于：LCKFB Linux SDK 与 Android 11 SDK，在 Linux 电脑（编译主机）上编译。来源：LCKFB wiki [第二部分：SDK编译](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/sdk-compile.html)。

JLCLab TaishanPi 1M [Linux 小手机项目](./index.md)的第 2 部分。如果只在现成固件上做应用开发，可以不编译 SDK；如果要适配驱动（例如在内核中加入 CH340 驱动）、点亮新屏幕、定制系统或做自己的板子，就离不开 SDK 编译。编译出错大多是环境问题。

视频课程（Bilibili）：[立创·泰山派RK3566 Linux开发板训练营第一课](https://www.bilibili.com/video/BV1QT4m1S7Ae/)。

## 环境 {#environment}

wiki 作者在 Windows 10 电脑上的虚拟机中编译，虚拟机按 [VirtualBox 编译主机](../../../low-level-dev/virtualbox-build-host.md) 搭建。环境不同可能出现其他错误，建议新手保持一致。

```
$ lsb_release -a
No LSB modules are available.
Distributor ID: Ubuntu
Description:    Ubuntu 18.04.6 LTS
Release:        18.04
Codename:       bionic
```

原理图讲解（嘉立创 EDA 专业版工程）：[https://pro.lceda.cn/editor#id=7360e73de5dd428e9f29e10573f2d8ac,tab=*560bd0a5ad4247b99a5038770b717786](https://pro.lceda.cn/editor#id=7360e73de5dd428e9f29e10573f2d8ac,tab=*560bd0a5ad4247b99a5038770b717786)

## Linux SDK {#linux-sdk}

通用参考：[Linux SDK](../../../low-level-dev/linux-sdk.md)，那里用的是非 repo 版本。本页使用 repo 版本。repo 用来管理 git 仓库，修改代码会有记录，但占用空间比非 repo 版本大一半左右。

### 下载 SDK {#download-the-sdk}

见[下载](../../../downloads.md)页面：百度网盘（立创·泰山派开发板资料），目录 `第05章.【立创·泰山派】系统SDK` -> `【SDK】Linux`。

需要下载的文件：

- repo 版本 SDK：
  ```
  tspi_linux_sdk_repo_20240131.tar.gz
  ```
- 其校验文件：
  ```
  tspi_linux_sdk_repo_20240131_md5sum.txt
  ```
- 预先下载好的 buildroot 软件包。网络差时编译中自动下载可能失败，用这个压缩包代替可以避免报错：
  ```
  buildroot_dl_4c7c9df616fb.tar.gz
  ```
- 其校验文件：
  ```
  buildroot_dl_4c7c9df616fb_md5sum.txt
  ```

wiki 中直接用百度网盘客户端下载到[环境搭建](./environment-setup.md#samba)中配置的 Samba 共享里（映射盘下的 `linux` 目录）。

### 校验 {#verify}

SDK 的 md5 应为 `a30f1d0fdb97ca994a82689fa26ba429`：

```
$ md5sum tspi_linux_sdk_repo_20240131.tar.gz
a30f1d0fdb97ca994a82689fa26ba429  tspi_linux_sdk_repo_20240131.tar.gz
```

与提供的值对比：

```
$ cat tspi_linux_sdk_repo_20240131_md5sum.txt
a30f1d0fdb97ca994a82689fa26ba429  tspi_linux_sdk_repo_20240131.tar.gz
```

`buildroot_dl_4c7c9df616fb.tar.gz` 同样校验。

### 解压 {#extract}

在下载目录中运行，耗时几分钟到一个小时左右。

```
$ tar -xvzf tspi_linux_sdk_repo_20240131.tar.gz
```

解压出来只有一个隐藏的 `.repo` 目录，用 `ls --all` 查看：

```
$ ls --all
.   buildroot_dl_4c7c9df616fb_md5sum.txt  .repo                                    tspi_linux_sdk_repo_20240131.tar.gz
..  buildroot_dl_4c7c9df616fb.tar.gz      tspi_linux_sdk_repo_20240131_md5sum.txt  下载前必读.txt
```

### 同步代码 {#sync-the-code}

repo 需要主机装有 git 和 Python。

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

注册两个 Python 版本，因为有的步骤用 Python 2，有的用 Python 3：

```
 $设置 python2.7
 sudo update-alternatives --install /usr/bin/python python /usr/bin/python2.7 1
 $设置 python3.6
 sudo update-alternatives --install /usr/bin/python python /usr/bin/python3.6 2
```

切换：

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

### 替换 buildroot dl 库 {#replace-the-buildroot-dl-directory}

在 SDK 目录中解压预先下载的软件包：

```
$ tar -xzf buildroot_dl_4c7c9df616fb.tar.gz
```

检查是否放到了正确位置：

```
ls buildroot/dl/
```

### 安装编译环境 {#install-build-dependencies}

```
sudo apt-get install git ssh make gcc libssl-dev liblz4-tool expect g++ patchelf chrpath gawk texinfo chrpath diffstat binfmt-support qemu-user-static live-build bison flex fakeroot cmake gcc-multilib g++-multilib unzip device-tree-compiler ncurses-dev
```

### 选择板级配置 {#select-the-board-configuration}

选择 `3. BoardConfig-rk3566-tspi-v10.mk`：

```
./build.sh lunch
```

### 编译 Buildroot {#build-buildroot}

选择 Buildroot。每次新开终端都要重新运行：

```
export RK_ROOTFS_SYSTEM=buildroot
```

全编译：

```
./build.sh all
```

:::note
`./build.sh all` 只编译 U-Boot、kernel、rootfs 和 recovery。完成后还要运行 `./mkfirmware.sh` 打包固件，再运行 `./build.sh updateimg` 生成镜像。烧录后发现不是自己编译的固件，通常就是漏了这两步。
:::

编译过程中会弹出电源域选择框，选错会编译报错：VCCIO4 和 VCCIO6 选 1.8 V，其余都选 3.3 V。如果没有弹出选择框，先安装 `sudo apt install whiptail` 再重新编译。

如果编译报错，请对照本教程检查虚拟机和软件包安装是否有遗漏。

打包固件：

```
./mkfirmware.sh
```

检查打包出的文件时间是否为当前时间。

#### 烧录分区固件 {#flash-the-separate-partition-images}

1. 从[下载](../../../downloads.md)页面获取 `Tspi_linux_config.cfg`：百度网盘 `第06章.【立创·泰山派】系统镜像` -> `【镜像】Ubuntu` -> `Tspi_Linux_config.cfg`。
2. 在 Windows 上打开 `RKDevTool.exe`，导入配置文件，把文件路径改为 Samba 盘中打包出的文件。
3. 按住 TaishanPi 1M 的 REC 键不放，轻按一下 RST 键，进入 Loader 模式后松开 REC。
4. 工具发现一个 LOADER 设备后，点击“执行”。

#### 生成并烧录 update.img {#make-and-flash-updateimg}

分区固件烧录时需要配置文件，分享给别人也不方便，可以打包成一个镜像。先运行 `./mkfirmware.sh` 确保固件是最新的：

```
./build.sh updateimg
```

SDK 中会多出一个时间为当前时间的 `update.img`。在 `RKDevTool.exe` 中打开“升级固件”页，选择 Samba 盘中的这个 `update.img`，按上面的方法进入 Loader 模式后开始升级。

烧录完成后稍等，HDMI 会显示 Buildroot 系统。

### 编译 Debian {#build-debian}

选择 Debian。每次新开终端都要重新运行：

```
export RK_ROOTFS_SYSTEM=debian
```

安装 Debian 编译环境：

```
cd debian
```

```
sudo apt-get install binfmt-support qemu-user-static live-build
```

```
sudo dpkg -i ubuntu-build-service/packages/*
```

这条命令的报错可以忽略，随后修复一下：

```
sudo apt-get install -f
```

回到 SDK 目录：

```
cd ..
```

单独编译 Debian：

```
./build.sh debian
```

提示时输入 sudo 密码。

第一次会在 `lb_config` 处报错：其配置中的镜像源在国外，国内难以访问。wiki 把它们换成国内镜像源。编译 64 位时，修改 `buster-desktop-arm64` 目录中的配置，把镜像源选项替换为：

```
 --mirror-bootstrap "http://mirrors.163.com/debian" \
 --mirror-chroot "http://mirrors.163.com/debian" \
 --mirror-chroot-security "http://mirrors.163.com/debian-security" \
 --mirror-binary "http://mirrors.163.com/debian" \
 --mirror-binary-security "http://mirrors.163.com/debian-security" \
```

:::note
要修改的文件在 wiki 中只出现在截图里，`buster-desktop-arm64` 下的具体文件名没有以文字给出。
:::

重新编译：

```
./build.sh debian
```

打包固件：

```
./mkfirmware.sh
```

带 eMMC 的板子可以按[烧录分区固件](#flash-the-separate-partition-images)烧录，使用同一个 `Tspi_Linux_config.cfg`。也可以生成一个镜像：

```
./build.sh updateimg
```

然后按[生成并烧录 update.img](#make-and-flash-updateimg) 烧录 `update.img`。一定要先运行 `./mkfirmware.sh` 再运行 `./build.sh updateimg`，并确认 `update.img` 的时间是最新的。

烧录完成后 HDMI 显示 Debian 桌面，账号和密码都是 `linaro`。

无 eMMC 版本制作 TF 卡镜像，wiki 中仍为 TODO。

### 编译 Ubuntu {#build-ubuntu}

wiki 中暂无说明，称后续会提供脚本。

### 单独编译 kernel（仅限带 eMMC 版本） {#build-only-the-kernel-emmc-boards}

全编译很慢、占用空间也大。如果只改了配置、驱动或设备树，单独编译并烧录内核即可：

```
./build.sh kernel
```

单独烧录 `boot.img`：在 `RKDevTool.exe` 中导入 `Tspi_Linux_config.cfg`，只勾选 `boot`，把 `boot` 的路径改为 `kernel` 目录下的 `boot.img`，进入 Loader 模式后点击“执行”。

## Android 11 SDK {#android-11-sdk}

通用参考：[Android SDK](../../../low-level-dev/android-sdk.md)，那里用的是非 repo 版本。本节使用 repo 版本。

### 下载 SDK {#download-the-sdk-1}

见[下载](../../../downloads.md)页面：百度网盘，目录 `第05章.【立创·泰山派】系统SDK` -> `【【SDK】Android`。

需要下载的文件：

- repo 版本 SDK：
  ```
  tspi_android_sdk_repo_20240202.tar.gz
  ```
- 其校验文件：
  ```
  tspi_android_sdk_repo_20240202_md5sum.txt
  ```

wiki 中保存到 Samba 盘下的 `android` 目录。

### 校验 {#verify-1}

md5 应为 `16936e9c6074ad753d50655ae53382ed`：

```
md5sum tspi_android_sdk_repo_20240202.tar.gz
16936e9c6074ad753d50655ae53382ed  tspi_android_sdk_repo_20240202.tar.gz
```

```
cat tspi_android_sdk_repo_20240202_md5sum.txt
16936e9c6074ad753d50655ae53382ed  tspi_android_sdk_repo_20240202.tar.gz
```

### 解压 {#extract-1}

耗时几分钟到一个小时左右。完成后可以删除 `tspi_android_sdk_repo_20240202.tar.gz` 以节省空间。

```
$ tar -xzf tspi_android_sdk_repo_20240202.tar.gz
```

解压结果是一个隐藏的 `.repo` 目录（用 `ls --all` 查看）。

### 同步代码 {#sync-the-code-1}

编译 Linux SDK 时已经安装过的可以跳过。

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

```
 $设置 python2.7
 sudo update-alternatives --install /usr/bin/python python /usr/bin/python2.7 1
 $设置 python3.6
 sudo update-alternatives --install /usr/bin/python python /usr/bin/python3.6 2
```

```
sudo update-alternatives --config python
```

Android 需选择 Python 3.6：

```
$ sudo update-alternatives --config python
There are 2 choices for the alternative python (providing /usr/bin/python).

  Selection    Path                Priority   Status
------------------------------------------------------------
* 0            /usr/bin/python3.6   2         auto mode
  1            /usr/bin/python2.7   1         manual mode
  2            /usr/bin/python3.6   2         manual mode

Press <enter> to keep the current choice[*], or type selection number: 2
```

同步：

```
.repo/repo/repo sync -l -j88
```

切换到开发板分支：

```
cd kernel/ && git clean -xdf && cd .. && repo forall -c "git checkout lckfb-tspi-v1.0.0"
```

先在 `kernel` 中执行 `git clean -xdf` 清除差异，否则切换会失败（wiki 称下一版 SDK 会解决）。然后 `repo forall -c "git checkout lckfb-tspi-v1.0.0"` 在每个仓库中切换到泰山派分支。

### 安装编译环境 {#install-build-dependencies-1}

```
sudo apt-get update && sudo apt-get install -y git python make openjdk-8-jdk git-core gnupg flex bison gperf build-essential zip curl zlib1g-dev libgl1-mesa-dev gcc-multilib g++-multilib libc6-dev-i386 lib32ncurses5-dev x11proto-core-dev libx11-dev lib32z1-dev libxml2-utils xsltproc unzip python bc imagemagick ccache schedtool libssl-dev libncursesw5-dbg libncursesw5-dev libncurses5 libncursesw5 libncursesada5-dev libncurses5-dbg libncurses5-dev libncursesada-doc libncursesada5 libncurses-dev libncurses-gst libncurses5-dev clang
```

### 全编译 Android 11 {#full-android-11-build}

编译 U-Boot、kernel 和 Android：

```
cd u-boot && ./make.sh rk3566 && cd ../kernel && make clean && make distclean && make ARCH=arm64 tspi_defconfig rk356x_evb.config android-11.config && make ARCH=arm64 tspi-rk3566-user-v10.img -j16 && cd .. && source build/envsetup.sh && lunch rk3566_tspi-userdebug && make installclean -j16 && make -j16 && ./mkimage.sh
```

和 Linux 一样会弹出电源域选择框：VCCIO4 和 VCCIO6 选 1.8 V，其余选 3.3 V。没有弹框时先安装 `sudo apt install whiptail` 再重新编译。

作者的 i7-9700、32 GB 内存电脑第一次编译用了 4 小时 26 分钟。之后不执行 `make clean` 的全编译只需几分钟。

打包固件：

```
 ./mkimage.sh
```

确认文件时间与编译时间接近：

```
$ ls rockdev/Image-rk3566_tspi/ -l
```

烧录分区固件：从[下载](../../../downloads.md)页面获取 `Android_All_Config.cfg`（百度网盘 `第06章.【立创·泰山派】系统镜像` -> `【镜像】Android` -> `Android_All_Config.cfg`），在 `RKDevTool.exe` 中导入，把路径改为 Samba 盘中的文件，进入 Loader 模式（按住 REC，轻按 RST，松开 REC）后点击“执行”。

也可以生成一个镜像。先运行 `./mkimage.sh` 确保固件是最新的：

```
./build.sh -u
```

会多出一个 `update.img`，像 Linux 一样在“升级固件”页烧录。烧录完成后 HDMI 显示 Android。

### 单独编译 kernel（仅限带 eMMC 版本） {#build-only-the-kernel-emmc-boards-1}

已成功全编译后，在 `kernel` 目录中：

```
make ARCH=arm64 BOOT_IMG=../rockdev/Image-rk3566_tspi/boot.img tspi-rk3566-user-v10.img -j72
```

没有全编译过时，在 `kernel` 目录中：

```
make ARCH=arm64 tspi_defconfig rk356x_evb.config android-11.config && make ARCH=arm64 tspi-rk3566-user-v10.img -j$(nproc) && cd .. && source build/envsetup.sh && lunch rk3566_tspi-userdebug && make installclean -j$(nproc) && make -j$(nproc) && ./mkimage.sh
```

单独烧录 `boot.img`：从[下载](../../../downloads.md)页面获取 `Android_Tspi_Kernel.cfg`（百度网盘 `第06章.【立创·泰山派】系统镜像` -> `【镜像】Android` -> `Android_Tspi_Kernel.cfg`），在 `RKDevTool.exe` 中导入，只勾选 `boot`，把 `boot` 的路径改为 `kernel` 目录下的 `boot.img`，进入 Loader 模式后点击“执行”。

## 单独编译驱动模块 {#build-a-single-driver-module}

适用于 Android 和 Linux，前提是已完成全编译并成功烧录。为改一个驱动重新编译、烧录内核很慢，可以只编译模块，放到板子上加载。示例是[触摸驱动](./touch-driver/index.md)中的 `my_touch` 驱动。

### Makefile {#makefile}

驱动 Makefile 中 `obj-y` 表示编译进内核，`obj-m` 表示编译成模块。通常由一个 config 变量决定，这里直接在 `my_touch` 的 Makefile 中改为模块：

```
#如果编译成.ko的话就选obj-m,如果编译到内核就obj-y
obj-m        += my_touch.o
```

单独编译生成 `my_touch.ko`：

```
kernel$ make ARCH=arm64 -C . M=./drivers/input/touchscreen/my_touch
```

- `ARCH=arm64`：目标架构为 64 位 ARM。
- `-C .`：内核源码目录为当前目录。
- `M=./drivers/input/touchscreen/my_touch`：要编译的模块所在的相对路径。

### 加载 my_touch.ko {#load-my_touchko}

用 [adb](../../adb.md) 把模块推送到板子上（Android 示例，源路径是 wiki 作者的 Samba 盘）：

```
adb root && adb remount && adb push Z:\tspi\Android11_20231007\PublicVersion\kernel\drivers\input\touchscreen\my_touch\my_touch.ko /vendor/lib/modules
```

- `adb root`：获取设备 root 权限，写 `/vendor/lib/modules` 需要它。
- `adb remount`：把文件系统重新挂载为可读写。
- `adb push <本地路径> <设备路径>`：把 `my_touch.ko` 复制到 `/vendor/lib/modules`。

进入 `adb shell` 加载模块：

```
rk3566_tspi:/ # insmod /vendor/lib/modules/my_touch.ko
```

检查是否加载成功：

```
rk3566_tspi:/ # lsmod
Module                  Size  Used by
my_touch               16384  0
bcmdhd               1175552  0
```
