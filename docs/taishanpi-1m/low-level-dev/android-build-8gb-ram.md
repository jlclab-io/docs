---
title: Android build with 8 GB of RAM
sidebar_label: Android build, 8 GB RAM
description: Community notes for building the TaishanPi 1M Android 11 SDK on a host with 8 GB of memory, with larger swap and a capped Java heap.
---

# Android build with 8 GB of RAM

Applies to: the LCKFB Android 11 SDK on a Linux PC (build host) with 8 GB of memory. From the LCKFB wiki: [Compile Android firmware with 8 GB of RAM](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-8g-memory-compiling-android-firmware.html). Contributed to the LCKFB wiki by 来之贾青葱.

These notes follow the [Android SDK](./android-sdk.md) build for the JLCLab TaishanPi 1M on a host with only 8 GB of RAM, and list the changes that made it succeed.

## Download and verify the SDK

Download the SDK and copy it to the build host (the author uses samba, into an `android` folder). Compare its MD5 sum with the one shipped with it:

```
md5sum tspi_android_sdk_repo_20240202.tar.gz
#自己校验的值
```

```
cat tspi_android_sdk_repo_20240202_md5sum.txt
#官方sdk提供的校验值
```

## Unpack

The archive can be deleted afterwards to save space. It unpacks to a hidden `.repo` directory (`ls --all` shows it):

```
$ tar -xzf tspi_android_sdk_repo_20240202.tar.gz
#sdk解压出来以后是一个.repo文件，以.开头的文件会隐藏，想要查看需要用 ls --all 命令。
```

## Sync the sources

Repo needs git and Python:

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

The `$设置 ...` lines are labels, not commands. Choose the Python version with option 0, 1 or 2, then sync.

## Switch to the board branch

The wiki gives this command, cut off after `repo forall -c`:

```
cd kernel/ && git clean -xdf && cd .. && repo forall -c
```

The wiki does not give the rest of the command. The [Ubuntu 22.04 notes](./ubuntu-22-04-build-host.md) show `repo forall -c "git checkout lckfb-tspi-v1.0.0"` used for the same purpose.

## Install build dependencies

```
sudo apt-get update && sudo apt-get install -y git python make openjdk-8-jdk git-core gnupg flex bison gperf build-essential zip curl zlib1g-dev libgl1-mesa-dev gcc-multilib g++-multilib libc6-dev-i386 lib32ncurses5-dev x11proto-core-dev libx11-dev lib32z1-dev libxml2-utils xsltproc unzip python bc imagemagick ccache schedtool libssl-dev libncursesw5-dbg libncursesw5-dev libncurses5 libncursesw5 libncursesada5-dev libncurses5-dbg libncurses5-dev libncursesada-doc libncursesada5 libncurses-dev libncurses-gst libncurses5-dev clang
```

## Full build of Android 11

This builds U-Boot, kernel and Android. The original command uses 16 jobs, which is too much for a small host; this variant uses the number of CPU threads:

```
cd u-boot && ./make.sh rk3566 && cd ../kernel && make clean && make distclean && make ARCH=arm64 tspi_defconfig rk356x_evb.config android-11.config && make ARCH=arm64 tspi-rk3566-user-v10.img -j$(nproc) && cd .. && source build/envsetup.sh && lunch rk3566_tspi-userdebug && make installclean -j$(nproc) && make -j$(nproc) && ./mkimage.sh
```

When the power domain dialog appears, choose 1.8 V for VCCIO4 and VCCIO6 and 3V3 for all others; a wrong choice makes the build fail. If the dialog does not appear, install whiptail and build again:

```
sudo apt install whiptail
```

## Package the firmware

```
./mkimage.sh

#查看时间是否和你编译时间接近，确保打包成功
ls rockdev/Image-rk3566_tspi/ -l
```

Check that the file times match your build time.

## Create update.img

```
./build.sh -u

#镜像打包完成，查看到目录下比之前多了一个 update.img 文件
ls rockdev/Image-rk3566_tspi/ -l
```

## If the build fails

### Check the swap size

With 8 GB of RAM the Android 11 build failed because the swap was too small (2 GB by default). Look at the swap file in `/` and the current swap:

```
cd /
ls
```

```
swapon --show
swapon -s
free -hm
```

### Adding a second swap file is not enough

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

This adds a 16 GB `/swap` next to the 2 GB `/swapfile`. The build still failed with two swap areas:

```
Filename    Type    Size      Used    Priority
/swapfile   file    2097148   233788  -2
/swap       file    16777212  6936    -3
```

### Replace the swap file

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

Step 6 is a line to put in `/etc/fstab` in place of the old `swapfile` entry. Afterwards `free -hm` shows 31G of swap.

### Remove a swap file

On Ubuntu 18.04:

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

### Java heap space

With the larger swap the build still failed with `java.lang.OutOfMemoryError: Java heap space`.

1. Edit `build/soong/java/droiddoc.go` in the SDK. In the `cmd.BuiltTool(ctx, "metalava")` chain, add the line `Flag("-J-Xmx3112m").` after `Flag(config.JavacVmFlags).`:

   ```go
   cmd.BuiltTool(ctx, "metalava").
       Flag(config.JavacVmFlags).
       Flag("-J-Xmx3112m").
       FlagWithArg("-encoding ", "UTF-8").
       FlagWithArg("-source ", javaVersion.String()).
       FlagWithRspFileInputList("@", srcs).
       FlagWithInput("@", srcJarList)
   ```

2. Make the kernel start using swap while about 1.5 GB of memory is still free. By default swap starts only when free memory is very low, and by then the system may already hang:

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

   Add `vm.min_free_kbytes=1500000` at the end of `/etc/sysctl.conf` and reboot.

3. Build again. With these changes the build succeeded.

### Alternative way to replace the swap file

The author also lists this sequence (from an AI assistant) for replacing `swapfile` with a 32 GB `swap2file`:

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
