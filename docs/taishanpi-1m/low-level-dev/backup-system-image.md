---
title: Back up the system image
sidebar_label: Back up the system image
description: Copy the running root file system of a TaishanPi 1M with rsync and turn it into a flashable image for other boards.
---

# Back up the system image

Applies to: the LCKFB vendor Ubuntu image, with a Linux PC or virtual machine and RKDevTool. Not tested on Armbian. From the LCKFB wiki: [Extract the on-board system image](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/extraction-board-system.html).

This page copies the system running on a JLCLab TaishanPi 1M into an image that can be flashed to other boards. It backs up the root file system only, not the userdata partition. The wiki announces a userdata backup section but has no content for it.

## Starting point

The wiki flashes `ubuntu20.04_hdmi_20240220_RNDIS_update.img` for the demonstration; normally the board already runs the system you want to keep. Note the name of the base image: you need it later to get its `parameter.txt` with RKDevTool.

## Network

The board must be on the network, in the same LAN as the PC or virtual machine. USB network sharing ([USB RNDIS network](../app-development/usb-rndis-network.md)) or Wi-Fi both work. Continue once the board can ping the virtual machine.

## On the TaishanPi

### Install rsync

```
sudo apt-get update
```

```
sudo apt-get install rsync
```

```
rsync -version
```

### Install and configure SSH

The wiki refers to its debug tools page for this step, see [Debug UART](../getting-started/interfaces/debug-uart.md).

```
sudo apt-get install openssh-client
```

```
sudo apt-get install openssh-server
```

Check that SSH is running:

```
ps -e|grep ssh
```

Both `sshd` and `ssh-agent` should be listed. Without `sshd`, the server is not running or not installed. If `ssh-agent` is missing although installed, start it and check again:

```
eval ssh-agent
```

Allow root login over SSH. Open the configuration:

```
vim /etc/ssh/sshd_config
```

Remove the `#` in front of this line, or add the line if it is missing. It lets root log in with any allowed method, including a password:

```
PermitRootLogin yes
```

Restart SSH:

```
sudo /etc/init.d/ssh restart
```

### Add a test file

Create a file in `/` that the original image does not have. If it is present after restoring the backup, the backup worked.

```
sudo echo "测试板载系统镜像提取---根目录" > /copy_test.txt
```

## On the virtual machine

### Install rsync and SSH

No `sshd_config` changes are needed here.

```
sudo apt-get update
sudo apt-get install rsync
sudo apt-get install openssh-client
sudo apt-get install openssh-server
```

```
ps -e|grep ssh
```

### Copy the board's file system

Create a folder for the copy:

```
mkdir rootfs_copy
```

Find the board's IP address (the wiki's board has `192.168.137.202`). Create `~/.ssh/config`:

```
vim ~/.ssh/config
```

with this content:

```
UserKnownHostsFile ~/.ssh/known_hosts
```

Copy the file system. This must run as root:

```
sudo rsync -avx root@192.168.137.202:/ rootfs_copy
```

Enter the virtual machine's password, answer `yes`, then enter the board's root password (`root` if you did not change it), and wait.

### Create an empty image

Set `count` to fit the size of the board's file system. `dd` writes `count` blocks of `bs` bytes of zeros from `/dev/zero` to `rootfs.img`; here 5000 x 1 MB = 5 GB.

```
dd if=/dev/zero of=rootfs.img  bs=1M count=5000
```

Format it as ext4 with the volume label `linuxroot` (`-F` forces creation over any existing file system, `-L` sets the label):

```
sudo mkfs.ext4 -F -L linuxroot rootfs.img
```

### Copy the files into the image

```
mkdir rootfs-mount
```

```
sudo mount rootfs.img rootfs-mount
```

Copy the file system taken from the board in `rootfs_copy`:

```
sudo cp -rfp rootfs_copy/* rootfs-mount
```

```
sudo umount rootfs-mount
```

Check and repair the file system in the image:

```
sudo e2fsck -p -f rootfs.img
```

## Get parameter.txt with RKDevTool

1. In RKDevTool, open the Advanced Function (高级功能) tab and load the original image, here `ubuntu20.04_hdmi_20240220_RNDIS_update.img`.
2. Click Unpack (解包) and wait. The tool reports Android firmware; it always does, ignore it.
3. The unpacked parts are in RKDevTool's folder, for example `/RKDevTool_Release_v2.92/Output/Android/Image`.

At this point you can already flash `rootfs.img` (made above) together with this `parameter.txt`.

## Pack an update.img with the SDK

This needs a [Linux SDK](./linux-sdk.md) that has been built at least once.

1. Put all files unpacked from the original image into the SDK's `rockdev` folder.
2. Copy the `rootfs.img` made in the virtual machine into `rockdev`, replacing the one there.
3. Pack:

```
./build.sh updateimg
```

`update.img` is written to the SDK's `rockdev` folder.

## Test

Flash the new `update.img` to another board, see [Install a system](../getting-started/install-system.md). The file `/copy_test.txt` is present on it.

:::warning
This backs up the root file system only. Data in the userdata partition is lost. userdata normally holds temporary files only, unless you put data there on purpose.
:::
