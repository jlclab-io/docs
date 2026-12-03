---
title: WSL2 编译主机
sidebar_label: WSL2 编译主机
description: 在 Windows 10 的 WSL2 中安装 Ubuntu 20.04，作为 TaishanPi 1M 厂商 SDK 的编译主机。
---

# WSL2 编译主机 {#wsl2-build-host}

**适用于：** 用作 LCKFB SDK 编译主机的 Windows 10 电脑 · **来源：** [LCKFB wiki：使用WSL2安装Ubuntu（不推荐）](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/wsl2-install-ubuntu.html)

:::warning
LCKFB 标注此方法为不推荐。编译 JLCLab TaishanPi 1M 的 SDK，LCKFB 主推 [Docker 编译主机](./docker-build-host.md)，[VirtualBox 编译主机](./virtualbox-build-host.md) 也可以。
:::

wiki 的演示系统是 Windows 10 专业版。WSL2 需要：

- Windows 10（x64）1903 或更高版本，内部版本 18362.1049 或更高。
- 支持 Hyper-V 虚拟化的电脑。

## 安装 PowerShell 和 Windows Terminal {#install-powershell-and-windows-terminal}

都从微软商店安装：

- [PowerShell](https://apps.microsoft.com/detail/9MZ1SNWT0N5D?rtc=1&hl=zh-cn&gl=CN)
- [Windows Terminal](https://www.microsoft.com/store/productId/9N0DX20HK701?ocid=pdpshare)

## 启用适用于 Linux 的 Windows 子系统 {#enable-the-windows-subsystem-for-linux}

以管理员身份运行 PowerShell，输入：

```
dism.exe /online /enable-feature /featurename:Microsoft-Windows-Subsystem-Linux /all /norestart
```

## 启用虚拟机平台 {#enable-the-virtual-machine-platform}

两种方法任选其一，无效时换另一种。

- PowerShell：

  ```
  dism.exe /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart
  ```

- 图形界面：搜索“启用或关闭windows功能”，勾选“虚拟机平台”。

完成后重启电脑。

## 安装 Linux 内核更新包 {#install-the-linux-kernel-update-package}

内核更新包会安装最新的 WSL 2 Linux 内核。从以下任一处获取，运行后一路下一步直到 Finish：

- 厂商网盘，见[下载](../downloads.md)：`百度网盘` -> `第07章.【立创·泰山派】开发工具` -> `wsl_update_x64.zip`（先解压）。
- 微软官网：[wsl_update_x64.msi](https://wslstorestorage.blob.core.windows.net/wslblob/wsl_update_x64.msi)

## 将 WSL 2 设为默认版本 {#set-wsl-2-as-the-default-version}

```
wsl --set-default-version 2
```

## 安装 Ubuntu {#install-ubuntu}

### 通过微软商店 {#from-the-microsoft-store}

:::warning
微软商店会把 Ubuntu 装在 C 盘。请先确认 C 盘空间足够放下 SDK。
:::

打开微软商店，搜索 `Ubuntu20.04`，安装“Ubuntu 20.04.6 LTS”。用以下命令查看已安装的发行版：

```
wsl --list --verbose
```

### 通过下载的安装包 {#from-a-downloaded-package}

1. 打开 [store.rg-adguard.net](https://store.rg-adguard.net/)，在搜索框中粘贴以下链接并搜索：

   ```
   https://apps.microsoft.com/detail/9MTTCL66CPXJ?ocid=pdpshare&hl=en-us&gl=US
   ```

2. 把安装包下载到自选的文件夹（wiki 使用 `F:\WSL2_Ubuntu20.04`）。
3. 把 `CanonicalGroupLimited.Ubuntu20.04LTS2004.6.16.0_neutral~_79rhkp1fndgsc.AppxBundle` 改名为 `CanonicalGroupLimited.Ubuntu20.04LTS2004.6.16.0_neutral~_79rhkp1fndgsc.zip`，解压到当前文件夹。
4. 把 `Ubuntu_2004.6.16.0_x64.appx` 改名为 `Ubuntu_2004.6.16.0_x64.zip` 并解压。其他解压出来的文件可以删除。
5. 在解压出的文件夹中，以管理员身份运行 `Ubuntu2004.exe`，等待安装。
6. 输入用户名和密码。不能使用 `root`，因为该用户已存在。

## 设置默认发行版 {#set-the-default-distribution}

```
wsl --set-default Ubuntu-20.04
```

## 开发者模式 {#developer-mode}

如果 Windows 设置中有开发者模式开关，请打开。wiki 说明这样可以避免部分电脑出现奇怪的错误；没有此选项可跳过。

## 允许访问 WSL2 文件系统 {#allow-access-to-the-wsl2-file-system}

如果默认用户不是 root，从 Windows 直接读写 WSL2 路径会因权限不足被拒绝。编译时需要把 SDK 放进 WSL2，所以要设置默认用户（换成你自己的 `ubuntu2004.exe` 路径）：

```
F:\WSL2_Ubuntu20.04\Ubuntu_2004.6.16.0_x64\ubuntu2004.exe config --default-user root
```

重启电脑，使设置生效。

## 启动 Ubuntu {#start-ubuntu}

- 商店安装：打开 Windows Terminal，从下拉菜单中选择“Ubuntu 20.04.6 LTS”。首次启动时设置用户名（不能是 `root`）和密码。
- 安装包安装：在解压安装包的文件夹中运行 `.exe`。

## 从 Windows 拷贝文件 {#copy-files-from-windows}

Windows 的磁盘挂载在 `/mnt` 下：

```
sudo ls /mnt/*
```

用 `cp` 拷贝文件（文件夹需先压缩）。例如 `/mnt/d/hello.c` 是 D 盘的 `hello.c`，`/home/lckfb/world.c` 是 Ubuntu 中 `lckfb` 主目录下的文件。
