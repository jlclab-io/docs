---
title: WSL2 build host
sidebar_label: WSL2 build host
description: Install Ubuntu 20.04 under WSL2 on Windows 10 as a build host for the TaishanPi 1M vendor SDKs.
---

# WSL2 build host

**Applies to:** a Windows 10 PC used as build host for the vendor SDKs · **Source:** [LCKFB wiki: Install Ubuntu with WSL2 (not recommended)](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/wsl2-install-ubuntu.html)

:::warning
LCKFB marks this method as not recommended. For the JLCLab TaishanPi 1M SDKs, LCKFB recommends the [Docker build host](./docker-build-host.md); a [VirtualBox build host](./virtualbox-build-host.md) also works.
:::

The wiki was written on Windows 10 Pro. WSL2 needs:

- Windows 10 (x64) version 1903 or later, build 18362.1049 or later.
- A computer that supports Hyper-V virtualization.

## Install PowerShell and Windows Terminal

Install both from the Microsoft Store:

- [PowerShell](https://apps.microsoft.com/detail/9MZ1SNWT0N5D?rtc=1&hl=zh-cn&gl=CN)
- [Windows Terminal](https://www.microsoft.com/store/productId/9N0DX20HK701?ocid=pdpshare)

## Enable the Windows Subsystem for Linux

Run PowerShell as administrator and enter:

```
dism.exe /online /enable-feature /featurename:Microsoft-Windows-Subsystem-Linux /all /norestart
```

## Enable the virtual machine platform

Use one of the two methods; if one has no effect, try the other.

- PowerShell:

  ```
  dism.exe /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart
  ```

- Graphical: search for "Turn Windows features on or off" (启用或关闭windows功能) and tick Virtual Machine Platform.

Restart the computer afterwards.

## Install the Linux kernel update package

The package installs the current WSL 2 Linux kernel. Get it from either place, run it and click through to Finish:

- The vendor cloud drive, see [Downloads](../downloads.md): `百度网盘` -> `第07章.【立创·泰山派】开发工具` -> `wsl_update_x64.zip` (unzip first).
- Microsoft: [wsl_update_x64.msi](https://wslstorestorage.blob.core.windows.net/wslblob/wsl_update_x64.msi)

## Set WSL 2 as the default version

```
wsl --set-default-version 2
```

## Install Ubuntu

### From the Microsoft Store

:::warning
The Store installs Ubuntu on drive C. Check that drive C has enough space for an SDK first.
:::

Open the Microsoft Store, search for `Ubuntu20.04` and install "Ubuntu 20.04.6 LTS". Check the installed distributions with:

```
wsl --list --verbose
```

### From a downloaded package

1. Open [store.rg-adguard.net](https://store.rg-adguard.net/), paste this link into the search box and search:

   ```
   https://apps.microsoft.com/detail/9MTTCL66CPXJ?ocid=pdpshare&hl=en-us&gl=US
   ```

2. Download the bundle to a folder of your choice (the wiki uses `F:\WSL2_Ubuntu20.04`).
3. Rename `CanonicalGroupLimited.Ubuntu20.04LTS2004.6.16.0_neutral~_79rhkp1fndgsc.AppxBundle` to `CanonicalGroupLimited.Ubuntu20.04LTS2004.6.16.0_neutral~_79rhkp1fndgsc.zip` and extract it in place.
4. Rename `Ubuntu_2004.6.16.0_x64.appx` to `Ubuntu_2004.6.16.0_x64.zip` and extract it. The other extracted files can be deleted.
5. In the extracted folder, run `Ubuntu2004.exe` as administrator and wait for the installation.
6. Enter a user name and password. The name `root` is not allowed because that user already exists.

## Set the default distribution

```
wsl --set-default Ubuntu-20.04
```

## Developer mode

If your Windows settings have a developer mode switch, turn it on. The wiki notes this avoids odd errors on some computers; skip it if the option does not exist.

## Allow access to the WSL2 file system

Writing to WSL2 paths from Windows fails with permission errors unless the default user is root. The SDK has to be copied into WSL2, so set the default user (use your own path to `ubuntu2004.exe`):

```
F:\WSL2_Ubuntu20.04\Ubuntu_2004.6.16.0_x64\ubuntu2004.exe config --default-user root
```

Restart the computer so the settings take effect.

## Start Ubuntu

- Store install: open Windows Terminal, pick "Ubuntu 20.04.6 LTS" from the drop-down list. On first start, set a user name (not `root`) and password.
- Package install: run the `.exe` in the folder where you extracted the package.

## Copy files from Windows

Windows drives are mounted under `/mnt`:

```
sudo ls /mnt/*
```

Copy files with `cp` (compress folders first). For example, `/mnt/d/hello.c` is `hello.c` on drive D, and `/home/lckfb/world.c` is a file in the `lckfb` home directory in Ubuntu.
