---
title: Build environment setup
sidebar_label: Environment setup
description: Prepare an Ubuntu build host for the TaishanPi 1M SDKs, with SSH and a Samba share to Windows.
---

# Build environment setup

**Applies to:** Ubuntu 18.04 build host (VirtualBox, VMware, WSL2 or native) with a Windows PC · **Source:** [LCKFB wiki: Part 1, environment setup](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/programming-environment-setup.html)

Part 1 of the [Linux phone project](./index.md) for the JLCLab TaishanPi 1M. Video lesson (Bilibili, Chinese): [TaishanPi RK3566 Linux board training camp, lesson 1](https://www.bilibili.com/video/BV1QT4m1S7Ae/).

## First steps with a new board

Before setting up the build host, try the board itself:

- HDMI output test.
- Screen mirroring to the PC: [scrcpy](../../scrcpy.md).
- The [adb tool](../../adb.md).

Downloads are on the [Downloads](../../../downloads.md) page. Flashing: [Install a system](../../../getting-started/install-system.md).

## Recommended PC

The Android and Linux SDKs are large. Build speed depends mainly on the number of CPU threads, the amount of RAM and disk speed.

Minimum requirements:

- CPU: 64-bit multi-core, at least 4 cores recommended.
- RAM: 16 GB or more recommended.
- Disk: a finished Android 11 build takes 204 GB, a finished Linux build 80 GB. Have more free space than that.
- OS: Ubuntu 18.04 LTS 64-bit or a later Linux.

Two configurations the wiki author tested:

| | Configuration 1 | Configuration 2 |
|---|---|---|
| Machine | Lenovo Xiaoxin 700 laptop | desktop |
| CPU | Intel Core i5 6300HQ | i7 9700 |
| RAM | 32 GB | 32 GB |
| Disk | 500 GB | 1 TB, 7200 rpm |
| Android build time without errors | about a day | about half a day |

## Ubuntu build host

Ubuntu is used for almost all Android and Linux builds: it is free, widely supported and has packaged development tools. Three ways to run it:

- **Virtual machine** on Windows (VirtualBox, VMware). The most common choice while learning and the one the wiki recommends for beginners. VMware is commercial software; get a licence yourself.
- **WSL2** on Windows 10. The simplest, but the wiki reports more problems and lower performance than the other two. Community guide by Wu Xu (武旭): [https://www.starss.cc/article?key=7qZIm8](https://www.starss.cc/article?key=7qZIm8). See also [WSL2 build host](../../../low-level-dev/wsl2-build-host.md).
- **Native install** on the PC's disk, dual boot. Best performance; the wiki author uses this.

### VirtualBox

The later parts of this project assume this setup: [VirtualBox build host](../../../low-level-dev/virtualbox-build-host.md).

### VMware

Community guide by the CSDN user supperman_009: [https://blog.csdn.net/supperman_009/article/details/135963726](https://blog.csdn.net/supperman_009/article/details/135963726).

Recommended versions:

- VMware Workstation 17 Pro: [https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion](https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion)
- Ubuntu `ubuntu-18.04.6-desktop-amd64`, from the USTC mirror [https://mirrors.ustc.edu.cn/ubuntu-releases/](https://mirrors.ustc.edu.cn/ubuntu-releases/), the Aliyun mirror [https://mirrors.aliyun.com/ubuntu-releases/](https://mirrors.aliyun.com/ubuntu-releases/) or [https://ubuntu.com/download](https://ubuntu.com/download) (slow from China).

## SSH

### Install the SSH server in Ubuntu

Skip if already installed.

```
sudo apt-get update

sudo apt-get install openssh-client
sudo apt-get install openssh-server
```

Start the SSH service:

```
/etc/init.d/ssh start
# output like the following means it started
[ ok ] Starting ssh (via systemctl): ssh.service.
```

The `[ ok ]` line means it started. Check that it runs:

```
sudo ps -e | grep ssh
```

Find the IP address:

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

### MobaXterm on Windows

Download the free edition from [https://mobaxterm.mobatek.net/download.html](https://mobaxterm.mobatek.net/download.html). The portable edition runs without installing; the installer edition installs with the default options. Open an SSH session to the Ubuntu IP address found above.

## Samba

Samba maps a directory of the Ubuntu VM to a Windows drive letter, so the SDK files can be opened from Windows like a local disk.

### Install

```
sudo apt-get install samba

sudo apt-get install smbclient
```

After installing, check the version:

```
samba -V
```

### Configure

```
sudo vi /etc/samba/smb.conf
```

Add:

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
`wucaicheng` is the wiki author's user name and `/home/wucaicheng/tspi` the author's directory. Replace both with your own.
:::

Set the Samba password for the user (again, use your own user name):

```
sudo smbpasswd -a wucaicheng
```

Restart Samba:

```
sudo /etc/init.d/samba restart
```

or:

```
sudo service smbd restart
```

### Map the share in Windows 10

1. Press Win+R and enter `\\` followed by the Ubuntu IP address.
2. Right-click the share and choose "Map network drive".
3. Pick a drive letter (the wiki uses `Z:`).
4. Enter the Samba user name and password.
5. The share now appears under Network locations as that drive letter.
