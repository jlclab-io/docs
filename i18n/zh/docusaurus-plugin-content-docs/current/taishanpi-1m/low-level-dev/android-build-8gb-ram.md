---
title: 8 GB 内存编译 Android
sidebar_label: 8 GB 内存编译 Android
description: 社区共建：在只有 8 GB 内存的主机上编译 TaishanPi 1M 的 Android 11 SDK，加大交换空间并限制 Java 堆。
---

# 8 GB 内存编译 Android {#android-build-with-8-gb-of-ram}

适用于：LCKFB Android 11 SDK，8 GB 内存的 Linux 电脑（编译主机）。来源：LCKFB wiki [【共建】8G内存编译Android固件](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-8g-memory-compiling-android-firmware.html)。由来之贾青葱贡献到 LCKFB wiki。

本页记录在只有 8 GB 内存的主机上按 [Android SDK](./android-sdk.md) 流程编译 JLCLab TaishanPi 1M 固件时，为编译成功所做的修改。

## 下载并校验 SDK {#download-and-verify-the-sdk}

下载 SDK 并传到编译主机（作者用 samba 传到 `android` 文件夹）。把它的 MD5 值与随包提供的值对比：

```
md5sum tspi_android_sdk_repo_20240202.tar.gz
#自己校验的值
```

```
cat tspi_android_sdk_repo_20240202_md5sum.txt
#官方sdk提供的校验值
```

## 解压 {#unpack}

解压后可以删除压缩包以节省空间。解压出来的是隐藏的 `.repo` 目录（`ls --all` 可见）：

```
$ tar -xzf tspi_android_sdk_repo_20240202.tar.gz
#sdk解压出来以后是一个.repo文件，以.开头的文件会隐藏，想要查看需要用 ls --all 命令。
```

## 同步代码 {#sync-the-sources}

repo 需要 git 和 Python：

```
sudo apt-get update
sudo apt-get install git -y
sudo apt install repo -y
sudo apt-get install python2.7
sudo apt-get install python3
$设置 python2.7
 sudo update-alternatives --install /usr/bin/python python /usr/bin/python2.7 1
 $设置 python3.6
 sudo update-alternatives --install /usr/bin/python python /usr/bin/python3.6 2

 sudo update-alternatives --config python

#然后通过选项 0，1，2 来切换 python 版本。

#最后开始同步
.repo/repo/repo sync -l -j88
```

`$设置 ...` 这几行只是说明，不是命令。通过选项 0、1、2 切换 Python 版本，然后同步。

## 切换到开发板分支 {#switch-to-the-board-branch}

wiki 给出的命令在 `repo forall -c` 之后就断了：

```
cd kernel/ && git clean -xdf && cd .. && repo forall -c
```

wiki 没有给出命令的其余部分。[Ubuntu 22.04 编译主机](./ubuntu-22-04-build-host.md)一页中出现过用于同样目的的 `repo forall -c "git checkout lckfb-tspi-v1.0.0"`。

## 安装编译环境 {#install-build-dependencies}

```
sudo apt-get update && sudo apt-get install -y git python make openjdk-8-jdk git-core gnupg flex bison gperf build-essential zip curl zlib1g-dev libgl1-mesa-dev gcc-multilib g++-multilib libc6-dev-i386 lib32ncurses5-dev x11proto-core-dev libx11-dev lib32z1-dev libxml2-utils xsltproc unzip python bc imagemagick ccache schedtool libssl-dev libncursesw5-dbg libncursesw5-dev libncurses5 libncursesw5 libncursesada5-dev libncurses5-dbg libncurses5-dev libncursesada-doc libncursesada5 libncurses-dev libncurses-gst libncurses5-dev clang
```

## 全编译 Android 11 {#full-build-of-android-11}

这条命令编译 U-Boot、内核和 Android。原命令用 16 个进程，对小主机要求太高；这里改为按 CPU 线程数自适应：

```
cd u-boot && ./make.sh rk3566 && cd ../kernel && make clean && make distclean && make ARCH=arm64 tspi_defconfig rk356x_evb.config android-11.config && make ARCH=arm64 tspi-rk3566-user-v10.img -j$(nproc) && cd .. && source build/envsetup.sh && lunch rk3566_tspi-userdebug && make installclean -j$(nproc) && make -j$(nproc) && ./mkimage.sh
```

弹出电源选择框时，VCCIO4 和 VCCIO6 选 1.8V，其余都选 3V3，选错会编译报错。如果没有弹出选择框，安装 whiptail 后重新编译：

```
sudo apt install whiptail
```

## 打包固件 {#package-the-firmware}

```
./mkimage.sh

#查看时间是否和你编译时间接近，确保打包成功
ls rockdev/Image-rk3566_tspi/ -l
```

确认文件时间与编译时间接近。

## 生成 update.img {#create-updateimg}

```
./build.sh -u

#镜像打包完成，查看到目录下比之前多了一个 update.img 文件
ls rockdev/Image-rk3566_tspi/ -l
```

## 编译失败处理 {#if-the-build-fails}

### 查看交换空间大小 {#check-the-swap-size}

8 GB 内存编译 Android 11 失败，原因是交换空间不够（默认 2 GB）。查看根目录下的 swap 文件和当前交换空间：

```
cd /
ls
```

```
swapon --show
swapon -s
free -hm
```

### 只增加第二个 swap 文件不够 {#adding-a-second-swap-file-is-not-enough}

```
#1.进入根
cd /

#2.每段块1M，共16384块，即16G
sudo dd if=/dev/zero of=/swap bs=1M count=16384

#3./swap 被初始化为一个交换空间
sudo mkswap /swap

#4.激活swap空间
sudo swapon /swap

#5.验证结果是否OK
free -hm
```

这会在 2 GB 的 `/swapfile` 之外再加一个 16 GB 的 `/swap`。两个交换分区并存时编译仍然失败：

```
Filename    Type    Size      Used    Priority
/swapfile   file    2097148   233788  -2
/swap       file    16777212  6936    -3
```

### 替换 swap 文件 {#replace-the-swap-file}

```
#1.进入根目录
cd /

#2.创建一个新的交换分区文件
sudo dd if=/dev/zero of=/swap2file bs=1M count=32768

#3.创建swap文件系统
sudo mkswap -f swap2file

#4.开启新的swap
sudo swapon swap2file

#5.关闭并删除原有的swap文件
sudo swapoff swapfile && sudo rm /swapfile

#6.设置开机启动:将/etc/fstab中的swapfile改为 swap2file
/swap2file none swap sw 0 0

#7.最后使用free -hm命令，验证是否ok。
free -hm
```

第 6 步是写进 `/etc/fstab` 的一行，替换原来的 `swapfile` 条目。完成后 `free -hm` 显示 31G 交换空间。

### 移除 swap 文件 {#remove-a-swap-file}

Ubuntu 18.04 上：

```
#停用原swap空间，并删除原swapfile文件。
#移除SWAP分区
#Ubuntu18.04要停用并删除SWAP文件，请按照下列步骤操作：
#1首先输入以下命令停用 SWAP 空间：
sudo swapoff -v /swapfile

#2在 /etc/fstab 文件中删除有效 swap 的行。

#3最后执行以下命令删除 swapfile 文件：
sudo rm /swapfile
```

### Java 堆空间不足 {#java-heap-space}

加大交换空间后，编译仍报 `java.lang.OutOfMemoryError: Java heap space`。

1. 修改 SDK 中的 `build/soong/java/droiddoc.go`。在 `cmd.BuiltTool(ctx, "metalava")` 的调用链中，在 `Flag(config.JavacVmFlags).` 之后插入一行 `Flag("-J-Xmx3112m").`：

   ```go
   cmd.BuiltTool(ctx, "metalava").
       Flag(config.JavacVmFlags).
       Flag("-J-Xmx3112m").
       FlagWithArg("-encoding ", "UTF-8").
       FlagWithArg("-source ", javaVersion.String()).
       FlagWithRspFileInputList("@", srcs).
       FlagWithInput("@", srcJarList)
   ```

2. 让系统在剩余内存约 1.5 GB 时就开始使用交换空间。默认要等内存极低时才启用 swap，那时系统可能已经卡死：

   ```
   #系统只有当虚拟内存不足才会启动Swap，比如系统默认内存只有6000KB时才会启用交换空间，但是此时系统可能已经卡死，无法启动swap，所以需要更改设置。
   #终端输入命令：
   sudo vim /etc/sysctl.conf
   #在最后面添加如下语句
   #大致1.5G
   vm.min_free_kbytes=1500000
   #保存退出
   #然后重启开机
   ```

   在 `/etc/sysctl.conf` 末尾加上 `vm.min_free_kbytes=1500000`，然后重启。

3. 重新编译。做了以上修改后编译成功。

### 另一种替换 swap 文件的方法 {#alternative-way-to-replace-the-swap-file}

作者还列出了一种（由 AI 提供的）把 `swapfile` 换成 32 GB `swap2file` 的步骤：

```
#1.停止使用当前的交换文件。可以使用以下命令停止使用swapfile：
sudo swapoff /swapfile

#2.创建新的交换文件swap2file。可以使用以下命令创建一个大小为32G的交换文件：
sudo fallocate -l 32G /swap2file

#3.设置交换文件的权限。使用以下命令设置交换文件的权限，以便只有root用户可以读写该文件：
sudo chmod 600 /swap2file

#4.将新的交换文件设置为交换空间。使用以下命令将新的交换文件设置为交换空间：
sudo mkswap /swap2file

#5.启用新的交换文件。使用以下命令启用新的交换文件：
sudo swapon /swap2file

#6.更新`/etc/fstab`文件。编辑`/etc/fstab`文件，将原来的swapfile条目替换为新的swap2file条目。例如，将以下内容添加到`/etc/fstab`文件中：
/swap2file none swap sw 0 0

#7.保存并关闭`/etc/fstab`文件。

#完成以上步骤后，系统将使用新的交换文件swap2file作为交换空间。
```
