---
title: 备份系统镜像
sidebar_label: 备份系统镜像
description: 用 rsync 拷出 TaishanPi 1M 上正在运行的根文件系统，做成可烧录到其他板子的镜像。
---

# 备份系统镜像 {#back-up-the-system-image}

适用于：LCKFB 厂商 Ubuntu 镜像，配合 Linux 电脑或虚拟机以及 RKDevTool。未在 Armbian 上公开测试。来源：LCKFB wiki [板载系统镜像提取](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/extraction-board-system.html)。

本页把 JLCLab TaishanPi 1M 上正在运行的系统备份成镜像，可烧录到其他板子。只备份根文件系统，不包括 userdata 分区。wiki 预留了 userdata 备份的章节，但没有内容。

## 起点 {#starting-point}

wiki 演示时烧录的是 `ubuntu20.04_hdmi_20240220_RNDIS_update.img`；正常情况下板子上已经是你要保留的系统。记住基础镜像的名字：后面要用 RKDevTool 解包它，取出 `parameter.txt`。

## 网络 {#network}

板子必须联网，并与电脑或虚拟机处于同一局域网。可以用 USB 共享网络（[USB RNDIS 网络](../app-development/usb-rndis-network.md)）或 Wi-Fi。板子能 ping 通虚拟机后再继续。

## 在 TaishanPi 上操作 {#on-the-taishanpi}

### 安装 rsync {#install-rsync}

```
sudo apt-get update
```

```
sudo apt-get install rsync
```

```
rsync -version
```

### 安装并配置 SSH {#install-and-configure-ssh}

wiki 在这一步参考了它的调试工具页面，见[调试串口](../getting-started/interfaces/debug-uart.md)。

```
sudo apt-get install openssh-client
```

```
sudo apt-get install openssh-server
```

检查 SSH 是否运行：

```
ps -e|grep ssh
```

应同时看到 `sshd` 和 `ssh-agent`。缺少 `sshd` 说明 SSH 服务没有启动或没有安装。如果已安装但缺少 `ssh-agent`，启动它后再检查：

```
eval ssh-agent
```

允许 root 通过 SSH 登录。打开配置文件：

```
vim /etc/ssh/sshd_config
```

删掉下面这行开头的 `#`，没有这行就自己加上。它允许 root 用任何允许的方式登录，包括密码：

```
PermitRootLogin yes
```

重启 SSH：

```
sudo /etc/init.d/ssh restart
```

### 添加测试文件 {#add-a-test-file}

在根目录创建一个原版镜像里没有的文件。恢复备份后该文件仍在，就说明备份成功。

```
sudo echo "测试板载系统镜像提取---根目录" > /copy_test.txt
```

## 在虚拟机上操作 {#on-the-virtual-machine}

### 安装 rsync 和 SSH {#install-rsync-and-ssh}

这里不需要修改 `sshd_config`。

```
sudo apt-get update
sudo apt-get install rsync
sudo apt-get install openssh-client
sudo apt-get install openssh-server
```

```
ps -e|grep ssh
```

### 拷贝板子的文件系统 {#copy-the-boards-file-system}

新建一个存放副本的文件夹：

```
mkdir rootfs_copy
```

查看板子的 IP 地址（wiki 中为 `192.168.137.202`）。创建 `~/.ssh/config`：

```
vim ~/.ssh/config
```

内容如下：

```
UserKnownHostsFile ~/.ssh/known_hosts
```

拷贝文件系统，必须用 root 权限：

```
sudo rsync -avx root@192.168.137.202:/ rootfs_copy
```

依次输入虚拟机的密码、`yes`、板子的 root 密码（未修改过则为 `root`），然后等待完成。

### 创建空镜像 {#create-an-empty-image}

`count` 按板子文件系统的大小设置。`dd` 从 `/dev/zero` 读取零值，写入 `count` 个 `bs` 大小的块到 `rootfs.img`；这里是 5000 x 1 MB = 5 GB。

```
dd if=/dev/zero of=rootfs.img  bs=1M count=5000
```

格式化为 ext4，卷标为 `linuxroot`（`-F` 强制覆盖已有文件系统，`-L` 设置卷标）：

```
sudo mkfs.ext4 -F -L linuxroot rootfs.img
```

### 把文件拷进镜像 {#copy-the-files-into-the-image}

```
mkdir rootfs-mount
```

```
sudo mount rootfs.img rootfs-mount
```

拷贝从板子取出的 `rootfs_copy` 中的文件系统：

```
sudo cp -rfp rootfs_copy/* rootfs-mount
```

```
sudo umount rootfs-mount
```

检查并修复镜像中的文件系统：

```
sudo e2fsck -p -f rootfs.img
```

## 用 RKDevTool 取出 parameter.txt {#get-parametertxt-with-rkdevtool}

1. 在 RKDevTool 中打开“高级功能”页，导入原始镜像，这里是 `ubuntu20.04_hdmi_20240220_RNDIS_update.img`。
2. 点击“解包”并等待完成。工具会显示 Android 固件，它总是这样显示，不用管。
3. 解出的文件在 RKDevTool 的目录中，例如 `/RKDevTool_Release_v2.92/Output/Android/Image`。

到这一步，已经可以把上面做好的 `rootfs.img` 和这个 `parameter.txt` 一起烧录。

## 用 SDK 打包 update.img {#pack-an-updateimg-with-the-sdk}

需要一个至少完整编译过一次的 [Linux SDK](./linux-sdk.md)。

1. 把从原始镜像解出的全部文件放进 SDK 的 `rockdev` 文件夹。
2. 把虚拟机中制作的 `rootfs.img` 拷贝到 `rockdev`，覆盖原有文件。
3. 打包：

```
./build.sh updateimg
```

`update.img` 生成在 SDK 的 `rockdev` 文件夹中。

## 测试 {#test}

把新的 `update.img` 烧录到另一块板子，见[安装系统](../getting-started/install-system.md)。板子上能看到 `/copy_test.txt`。

:::warning
此方法只备份根文件系统，userdata 分区的数据会丢失。除非特意把数据放在那里，userdata 一般只存放临时文件。
:::
