---
title: 编译主机搭建
sidebar_label: 编译主机搭建
description: 在 VMware 中搭建 Ubuntu 22.04 虚拟机，并通过 Samba 与 Windows 共享文件，用于编译 TaishanPi 3M 厂商 SDK。
---

# 编译主机搭建

**适用于：** LCKFB 厂商 SDK（Android 14、Debian 12、Ubuntu 24、Buildroot）。不适用于 Armbian（Armbian 有自己的构建系统）。来源：[LCKFB wiki：VMware搭建Ubuntu22系统](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/host-setup/vmware-ubuntu22.html)、[LCKFB wiki：Samba搭建](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/host-setup/samba-setup.html)

编译 JLCLab TaishanPi 3M 的 Android、Debian 和 Buildroot 等系统镜像，需要一台稳定的 Linux 主机。本节所有 SDK 页面都默认在这里搭建的 Ubuntu 22.04 虚拟机中操作。相比直接在物理机上安装 Linux，在 Windows 上用 VMware 运行 Ubuntu 有几个好处：

- 不破坏现有的 Windows 工作环境，风险小。
- 可以备份和还原整个虚拟机，出问题可以快速回退。
- 多个项目可以各用一台独立的虚拟机，互不影响。

## 在 VMware 中搭建 Ubuntu 22.04 {#ubuntu-2204-in-vmware}

### 获取 VMware Workstation {#get-vmware-workstation}

两种方式任选其一：

1. 在 [VMware 官网](https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion) 下载最新版 VMware Workstation Pro 安装包，需要注册账号并登录。
2. 或者从 LCKFB 网盘（见[下载](../downloads.md)）开发工具中的 `VMwareWorkstation/` 目录下载。LCKFB 推荐 `25H2 for Windows` 版本，各版本的区别见该目录中的 `README.md`。

双击安装包完成安装，之后桌面上会出现 VMware Workstation 的图标。

### 获取 Ubuntu 22.04 镜像 {#get-the-ubuntu-2204-image}

两种方式任选其一：

1. 打开 [Ubuntu 发布页](https://releases.ubuntu.com/jammy/)，下载 `64-bit PC (AMD64) desktop image`。
2. 或者从 LCKFB 网盘（见[下载](../downloads.md)）的 `开发工具/Ubuntu22-ISO/` 目录下载。

### 创建虚拟机 {#create-the-virtual-machine}

打开 VMware Workstation Pro，点击“创建新的虚拟机”（或者在 **File** 菜单中选择 **New Virtual Machine...**），按向导使用 Ubuntu 22.04 镜像完成配置。

### 首次启动 {#first-boot}

点击绿色三角按钮启动虚拟机。如果主机接了其他外设，VMware 可能会弹出相关对话框，点 **OK** 即可。完成 Ubuntu 安装程序后即可进入系统桌面。

### 调整虚拟机硬件 {#change-the-virtual-hardware}

在 VMware Workstation Pro 主界面左侧选中虚拟机，点击上方的“编辑虚拟机设置”，即可修改内存大小、CPU 核心数、网络适配器等硬件配置。各系统对主机的最低要求见对应的 SDK 页面，例如 [Android 14](./android14-sdk.md#build-the-image)。

## 用 Samba 共享文件 {#share-files-with-samba}

在虚拟机中编译 SDK 时，经常需要在 Windows 和 Ubuntu 之间传输文件。Samba 可以把 Ubuntu 虚拟机中的目录以网络驱动器的形式映射到 Windows 资源管理器中。主要用途：

- **镜像烧录：** 虚拟机中编译出的 `.img` 镜像，可以直接由 Windows 上的烧录工具读取，不用先手动复制。
- **下载压缩包：** 网盘中体积很大的 SDK 压缩包可以直接下载到映射的网络驱动器，相当于直接下载到虚拟机中。
- **编辑源码：** 用 Windows 上习惯的编辑器（VS Code、Notepad++ 等）直接打开虚拟机中的源码，保存后立刻在虚拟机中编译。编辑文件 LCKFB 推荐使用 `SSH + VSCode`。
- **文件备份：** 编译产物、日志等随时可以从 Windows 侧访问和备份，不必每次都用 SSH 传输。

相比 VMware 自带的共享文件夹，Samba 兼容性更好，也更稳定可靠。

### 安装 Samba {#install-samba}

启动虚拟机，更新软件包列表：

```bash
sudo apt update
```

安装 Samba：

```bash
sudo apt install samba smbclient -y
```

检查是否安装成功，能输出 Samba 版本号即可：

```bash
samba --version
```

在用户目录下创建共享目录：

```bash
mkdir -p ~/share
chmod -R 0777 ~/share
```

### 配置 Samba {#configure-samba}

用 `tee` 把共享定义追加到 `/etc/samba/smb.conf` 末尾：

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

:::tip 参数说明

- `ubuntu22-share-folder`：共享名称，可以自定义。
- `path`：共享目录路径，需与前面创建的目录一致。
- `valid users`：允许访问的用户，需与当前登录用户一致。
- `write list`：允许写入的用户，需与当前登录用户一致。
- `admin users`：管理员用户，需与当前登录用户一致。
- `create mask`：新建文件的权限掩码，一般设为 `0755`。
- `directory mode`：新建目录的权限掩码，一般设为 `0755`。
- `writable`：设为 `yes` 允许写入。
- `read only`：设为 `No` 允许读写。
- `browsable`：设为 `yes` 允许浏览。
- `public`：设为 `yes` 允许公共访问。
- `comment`：共享的描述信息，可以自定义。

:::

可以用 `cat /etc/samba/smb.conf` 确认配置已经写入。

### 设置 Samba 用户密码 {#set-the-samba-password}

为当前用户设置 Samba 访问密码：

```bash
sudo smbpasswd -a lckfb
```

输入两次密码（可以与登录密码相同），完成后会提示 `Added user`。之后在 Windows 中映射网络驱动器时，用户名为 `lckfb`，密码为刚才设置的密码。

重启 Samba 服务使配置生效：

```bash
sudo systemctl restart smbd
```

### 在 Windows 中映射网络驱动器 {#map-the-network-drive-in-windows}

1. 打开 Windows 的“此电脑”，右键点击“网络”，选择“映射网络驱动器”。
2. 选择一个盘符，在文件夹栏中输入 `\\虚拟机IP地址\Samba共享名称`。共享名称就是 `/etc/samba/smb.conf` 中配置的名称（上例为 `[ubuntu22-share-folder]`），虚拟机 IP 地址可以用 `ip addr` 查看。
3. 按提示输入 Samba 用户名和密码。

之后资源管理器会打开映射的驱动器。

### 测试 {#test}

在 Windows 的映射盘中新建一个测试文件并写入一些内容，然后在 Ubuntu 虚拟机中进入共享目录，确认能看到这个文件。

### 注意事项与常见问题 {#notes-and-common-problems}

- **防火墙：** Ubuntu 虚拟机的防火墙需要放行 Samba 相关端口（如 137-139、445），否则 Windows 无法连接。
- **权限：** 共享目录的权限要正确，保证 Windows 用户有读写权限。
- **网络：** 虚拟机网络建议使用“桥接模式”，让虚拟机和宿主机处于同一局域网。
- **服务状态：** 无法访问共享时，用 `sudo systemctl status smbd` 检查 Samba 服务是否在运行。
- **用户名和密码：** 连接时使用已添加到 Samba 的用户名和密码。

#### apt install 时出现 lock-frontend 错误 {#lock-frontend-error-from-apt-install}

安装 Samba 时出现 `Could not get lock /var/lib/dpkg/lock-frontend`，说明有其他包管理进程正在运行。通常稍等一会再试即可。如果很着急，可以结束占用锁的进程（wiki 中的示例进程号为 2277）：

```bash
sudo kill -9 2277
```
