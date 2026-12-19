---
title: Android build with 8 GB of RAM
sidebar_label: Android build, 8 GB RAM
description: Community notes for building the TaishanPi 1M Android 11 SDK on a host with 8 GB of memory, with larger swap and a capped Java heap.
---

# Android build with 8 GB of RAM

**Applies to:** vendor Android 11 SDK on a Linux build host with 8 GB of RAM · **Source:** [LCKFB wiki: Compile Android firmware with 8 GB of RAM](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-8g-memory-compiling-android-firmware.html)

A community contribution to the LCKFB wiki.

These notes follow the [Android SDK](./android-sdk.md) build for the JLCLab TaishanPi 1M on a host with only 8 GB of RAM, and list the changes that made it succeed.

## Download and verify the SDK

Download the SDK and copy it to the build host (the author uses samba, into an `android` folder). Compare its MD5 sum with the one shipped with it:

```
md5sum tspi_android_sdk_repo_20240202.tar.gz
# your checksum
```

```
cat tspi_android_sdk_repo_20240202_md5sum.txt
# checksum shipped with the SDK
```

## Unpack

The archive can be deleted afterwards to save space. It unpacks to a hidden `.repo` directory (`ls --all` shows it):

```
$ tar -xzf tspi_android_sdk_repo_20240202.tar.gz
# The SDK unpacks to .repo; names starting with . are hidden, use ls --all to see them.
```

## Sync the sources

Repo needs git and Python:

```
sudo apt-get update
sudo apt-get install git -y
sudo apt install repo -y
sudo apt-get install python2.7
sudo apt-get install python3
# python2.7
 sudo update-alternatives --install /usr/bin/python python /usr/bin/python2.7 1
 # python3.6
 sudo update-alternatives --install /usr/bin/python python /usr/bin/python3.6 2

 sudo update-alternatives --config python

# Then choose the Python version with option 0, 1 or 2.

# Finally, sync
.repo/repo/repo sync -l -j88
```

Choose the Python version with option 0, 1 or 2, then sync.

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

# Check that the file times are close to your build time
ls rockdev/Image-rk3566_tspi/ -l
```

Check that the file times match your build time.

## Create update.img

```
./build.sh -u

# The directory now also contains update.img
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
#1. Go to the root directory
cd /

#2. 16384 blocks of 1 MB, 16 GB in total
sudo dd if=/dev/zero of=/swap bs=1M count=16384

#3. Initialize /swap as swap space
sudo mkswap /swap

#4. Enable the swap space
sudo swapon /swap

#5. Check the result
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
#1. Go to the root directory
cd /

#2. Create a new swap file
sudo dd if=/dev/zero of=/swap2file bs=1M count=32768

#3. Format it as swap
sudo mkswap -f swap2file

#4. Enable the new swap
sudo swapon swap2file

#5. Disable and delete the old swap file
sudo swapoff swapfile && sudo rm /swapfile

#6. Enable it at boot: replace swapfile with swap2file in /etc/fstab
/swap2file none swap sw 0 0

#7. Check with free -hm
free -hm
```

Step 6 is a line to put in `/etc/fstab` in place of the old `swapfile` entry. Afterwards `free -hm` shows 31G of swap.

### Remove a swap file

On Ubuntu 18.04:

```
# Disable and delete the swap file on Ubuntu 18.04
#1. Disable the swap space:
sudo swapoff -v /swapfile

#2. Delete the active swap line from /etc/fstab.

#3. Delete the swap file:
sudo rm /swapfile
```

### Java heap space

With the larger swap the build still failed with `java.lang.OutOfMemoryError: Java heap space`.

1. Make the kernel start using swap while about 1.5 GB of memory is still free. By default swap starts only when free memory is very low, and by then the system may already hang:

   ```
   # By default swap is used only when free memory is very low; by then the system may already hang.
   # In a terminal:
   sudo vim /etc/sysctl.conf
   # Add at the end (about 1.5 GB):
   vm.min_free_kbytes=1500000
   # Save, quit and reboot
   ```

   Add `vm.min_free_kbytes=1500000` at the end of `/etc/sysctl.conf` and reboot.

2. Build again. With these changes the build succeeded.

### Alternative way to replace the swap file

The author also lists this sequence (from an AI assistant) for replacing `swapfile` with a 32 GB `swap2file`:

```
#1. Stop using the current swap file:
sudo swapoff /swapfile

#2. Create a 32 GB swap file swap2file:
sudo fallocate -l 32G /swap2file

#3. Allow only root to read and write it:
sudo chmod 600 /swap2file

#4. Format it as swap:
sudo mkswap /swap2file

#5. Enable it:
sudo swapon /swap2file

#6. In /etc/fstab, replace the swapfile entry with this line:
/swap2file none swap sw 0 0

#7. Save and close /etc/fstab.

# The system now uses swap2file as swap space.
```
