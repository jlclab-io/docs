---
title: 编译环境搭建
sidebar_label: 环境搭建
description: 为 TaishanPi 1M 的 SDK 准备 Ubuntu 编译主机，并配置 SSH 和到 Windows 的 Samba 共享。
---

# 编译环境搭建 {#build-environment-setup}

**适用于：** Ubuntu 18.04 编译主机（VirtualBox、VMware、WSL2 或直接安装），配合 Windows 电脑 · **来源：** [LCKFB wiki：第一部分：环境搭建](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/programming-environment-setup.html)

JLCLab TaishanPi 1M [Linux 小手机项目](./index.md)的第 1 部分。视频课程（Bilibili）：[立创·泰山派RK3566 Linux开发板训练营第一课](https://www.bilibili.com/video/BV1QT4m1S7Ae/)。

## 新板上手 {#first-steps-with-a-new-board}

搭建编译主机之前，先试用开发板本身：

- HDMI 屏幕输出测试。
- 同屏显示到电脑：[scrcpy](../../scrcpy.md)。
- [adb 工具](../../adb.md)。

资料下载见[下载](../../../downloads.md)页面，烧录见[安装系统](../../../getting-started/install-system.md)。

## 电脑配置推荐 {#recommended-pc}

Android 和 Linux SDK 都很大。编译速度主要取决于 CPU 线程数、内存大小和硬盘读写速度。

基本要求：

- CPU：64 位多核处理器，推荐至少 4 核。
- 内存：推荐 16 GB 或更多。
- 硬盘：Android 11 编译完成后占 204 GB，Linux 编译完成后占 80 GB，可用空间需大于这些值。
- 操作系统：Ubuntu 18.04 LTS 64 位或更高版本的 Linux。

wiki 作者测试过的两套配置：

| | 配置一 | 配置二 |
|---|---|---|
| 机器 | 联想小新700 笔记本 | 台式机 |
| CPU | Intel 酷睿 i5 6300HQ | i7 9700 |
| 内存 | 32 GB | 32 GB |
| 硬盘 | 500 GB | 1 TB，7200 转 |
| 无报错时编译 Android 用时 | 约一天 | 约半天 |

## Ubuntu 编译主机 {#ubuntu-build-host}

几乎所有 Android 和 Linux 编译都使用 Ubuntu：免费、支持广泛、开发工具有现成的软件包。三种运行方式：

- **虚拟机**：在 Windows 上用 VirtualBox、VMware 等。学习阶段最常见，也是 wiki 推荐给新手的方式。VMware 是商业软件，需自行解决授权。
- **WSL2**：Windows 10 上的 Linux 子系统。最简单，但据 wiki 所说问题较多，性能也不如另外两种。武旭贡献的社区教程：[https://www.starss.cc/article?key=7qZIm8](https://www.starss.cc/article?key=7qZIm8)。另见 [WSL2 编译主机](../../../low-level-dev/wsl2-build-host.md)。
- **直接安装**到电脑硬盘，双系统启动。性能最好，wiki 作者平时使用这种方式。

### VirtualBox {#virtualbox}

本项目后续部分以此环境为准：[VirtualBox 编译主机](../../../low-level-dev/virtualbox-build-host.md)。

### VMware {#vmware}

夜魔009 贡献的社区教程：[https://blog.csdn.net/supperman_009/article/details/135963726](https://blog.csdn.net/supperman_009/article/details/135963726)。

推荐版本：

- VMware Workstation 17 Pro：[https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion](https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion)
- Ubuntu `ubuntu-18.04.6-desktop-amd64`，可从中科大源 [https://mirrors.ustc.edu.cn/ubuntu-releases/](https://mirrors.ustc.edu.cn/ubuntu-releases/)、阿里云源 [https://mirrors.aliyun.com/ubuntu-releases/](https://mirrors.aliyun.com/ubuntu-releases/) 或官网 [https://ubuntu.com/download](https://ubuntu.com/download)（国内很慢）下载。

## SSH {#ssh}

### 在 Ubuntu 中安装 SSH 服务 {#install-the-ssh-server-in-ubuntu}

已经安装的可以跳过。

```
sudo apt-get update

sudo apt-get install openssh-client
sudo apt-get install openssh-server
```

启动 SSH 服务：

```
/etc/init.d/ssh start
#显然如下表示启动正常
[ ok ] Starting ssh (via systemctl): ssh.service.
```

出现 `[ ok ]` 表示启动正常。检查是否在运行：

```
sudo ps -e | grep ssh
```

查看 IP 地址：

```
root@wucaicheng-virtual-machine:/home/wucaicheng# ifconfig
ens33: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500
        inet 192.168.20.129  netmask 255.255.255.0  broadcast 192.168.20.255
        inet6 fe80::dfc7:1050:ebe5:632c  prefixlen 64  scopeid 0x20<link>
        ether 00:0c:29:e6:57:8a  txqueuelen 1000  (Ethernet)
        RX packets 21658081  bytes 32767560390 (32.7 GB)
        RX errors 21125  dropped 21141  overruns 0  frame 0
        TX packets 1771567  bytes 102577817 (102.5 MB)
        TX errors 0  dropped 0 overruns 0  carrier 0  collisions 0
        device interrupt 19  base 0x2000

lo: flags=73<UP,LOOPBACK,RUNNING>  mtu 65536
        inet 127.0.0.1  netmask 255.0.0.0
        inet6 ::1  prefixlen 128  scopeid 0x10<host>
        loop  txqueuelen 1000  (Local Loopback)
        RX packets 659  bytes 92550 (92.5 KB)
        RX errors 0  dropped 0  overruns 0  frame 0
        TX packets 659  bytes 92550 (92.5 KB)
        TX errors 0  dropped 0 overruns 0  carrier 0  collisions 0
```

### Windows 上的 MobaXterm {#mobaxterm-on-windows}

从 [https://mobaxterm.mobatek.net/download.html](https://mobaxterm.mobatek.net/download.html) 下载免费版。便携版解压即用，安装版一路默认安装即可。然后用上面查到的 Ubuntu IP 地址建立 SSH 会话。

## Samba {#samba}

Samba 把 Ubuntu 虚拟机里的目录映射成 Windows 的一个盘符，这样就能像访问本地磁盘一样在 Windows 中打开 SDK 文件。

### 安装 {#install}

```
sudo apt-get install samba

sudo apt-get install smbclient
```

安装完成后查看版本：

```
samba -V
```

### 配置 {#configure}

```
sudo vi /etc/samba/smb.conf
```

写入配置：

```
[EX_DISK_A]
   comment = share folder
   browseable = yes
   path = /home/wucaicheng/tspi
   valid users = wucaicheng, wucaicheng
   write list = wucaicheng, wucaicheng
   inherit owner = yes
   browsable = yes
   admin users = wucaicheng, wucaicheng
   public = yes
   writable = yes
   create mask = 0755
   read only = No
   directory mode = 0755
```

:::warning
`wucaicheng` 是 wiki 作者的用户名，`/home/wucaicheng/tspi` 是作者的目录，两者都要换成你自己的。
:::

为该用户设置 Samba 访问密码（同样换成你自己的用户名）：

```
sudo smbpasswd -a wucaicheng
```

重启 Samba：

```
sudo /etc/init.d/samba restart
```

或者：

```
sudo service smbd restart
```

### 映射到 Windows 10 {#map-the-share-in-windows-10}

1. 按 Win+R，输入 `\\` 加 Ubuntu 的 IP 地址。
2. 右键共享目录，选择“映射网络驱动器”。
3. 选一个盘符（wiki 中用的是 `Z:`）。
4. 输入 Samba 用户名和密码。
5. 之后在“网络位置”中就能看到该盘符，可以当作普通磁盘使用。
