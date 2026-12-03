---
title: TaishanPi 4M SDK 的编译主机
sidebar_label: 编译主机
description: 为编译 JLCLab TaishanPi 4M 的 LCKFB SDK 搭建 Ubuntu 22.04 虚拟机和 Samba 共享。
---

# 编译主机 {#build-host}

**适用于：** LCKFB Android 14 和 Linux SDK，不适用于 Armbian · **来源：** [LCKFB wiki：VMware 搭建 Ubuntu 系统](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/host-setup/vmware-ubuntu22.html)、[LCKFB wiki：Samba](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/host-setup/samba-setup.html)

LCKFB 在 Ubuntu 22.04 上编译 JLCLab TaishanPi 4M 的 Android、Debian 和 Buildroot 镜像，Ubuntu 以 VMware 虚拟机的形式跑在 Windows 上。虚拟机不破坏现有的 Windows 环境，方便备份和还原，还可以每个项目用一台。本站所有 SDK 页面都默认使用这样的主机。

## VMware 里的 Ubuntu 22.04 {#ubuntu-2204-in-vmware}

1. 获取 VMware Workstation Pro：从 [vmware.com](https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion) 下载（需要注册账号），或从[下载中心](../downloads.md)开发工具目录下的 `VMwareWorkstation` 目录下载。LCKFB 推荐 `25H2 for Windows` 版本，其他版本的区别见目录里的 `README.md`。
2. 安装。
3. 获取 Ubuntu 22.04 桌面版镜像（`64-bit PC (AMD64) desktop image`）：从 [releases.ubuntu.com](https://releases.ubuntu.com/jammy/) 下载，或从同一开发工具目录下的 `Ubuntu22-ISO` 目录下载。
4. 在 VMware 里用这个镜像新建虚拟机（**File** > **New Virtual Machine...**），启动并完成 Ubuntu 安装。

虚拟机的硬件（内存、CPU 核数、网卡）之后可以在 **编辑虚拟机设置** 里修改。各 SDK 需要的最低配置见镜像编译页面。

## Samba 共享 {#samba-share}

Samba 能把虚拟机里的目录映射成 Windows 的网络驱动器。这样 Windows 上的 RKDevTool 可以直接读取编译好的镜像，大体积的 SDK 压缩包可以直接下载到虚拟机里，也可以用 Windows 上的编辑器改源码。LCKFB 认为它比 VMware 自带的共享文件夹更稳定。

安装 Samba 并创建共享目录：

```bash
sudo apt update
sudo apt install samba smbclient -y
samba --version
mkdir -p ~/share
chmod -R 0777 ~/share
```

在 `/etc/samba/smb.conf` 末尾追加一个共享。示例用户是 `lckfb`，换成你自己的用户名和路径：

```bash
echo "
[ubuntu22-share-folder]
	comment = share folder
	browseable = yes
	path = /home/lckfb/share
	valid users = lckfb, lckfb
	write list = lckfb, lckfb
	inherit owner = yes
	browsable = yes
	admin users = lckfb, lckfb
	public = yes
	writable = yes
	create mask = 0755
	read only = No
	directory mode = 0755
" | sudo tee -a /etc/samba/smb.conf
```

`[ubuntu22-share-folder]` 是共享名。`path` 必须是上面创建的目录。`valid users`、`write list` 和 `admin users` 必须是当前登录的用户。

为用户设置 Samba 密码并重启服务：

```bash
sudo smbpasswd -a lckfb
sudo systemctl restart smbd
```

在 Windows 的 **此电脑** 里右键 **网络**，选择 **映射网络驱动器**，输入 `\\<虚拟机 IP 地址>\ubuntu22-share-folder`。虚拟机地址用 `ip addr` 查看。用 Samba 用户名和密码登录。

### 连不上时 {#if-it-does-not-work}

- 虚拟机防火墙要放行 Samba 端口（137 到 139、445）。
- 共享目录的权限要设置正确。
- 网络用桥接模式，让 Windows 和虚拟机在同一个局域网。
- 用 `sudo systemctl status smbd` 检查服务状态。
- `apt install` 时出现 `Could not get lock /var/lib/dpkg/lock-frontend`，说明有别的包管理进程在运行，等它结束即可。
