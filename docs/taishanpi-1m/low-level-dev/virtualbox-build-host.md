---
title: VirtualBox build host
sidebar_label: VirtualBox build host
description: Set up an Ubuntu 18.04 virtual machine in VirtualBox on Windows to build the TaishanPi 1M vendor SDKs.
---

# VirtualBox build host

Applies to: a Windows PC (build host). From the LCKFB wiki: [VirtualBox compilation environment](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/virtualBox-ubuntu-compiling-environment.html).

This page sets up an Ubuntu 18.04 virtual machine in VirtualBox for building the JLCLab TaishanPi 1M vendor SDKs.

## Install VirtualBox

1. Download the installer for your host system from [virtualbox.org/wiki/Downloads](https://www.virtualbox.org/wiki/Downloads). The wiki uses the Windows build, `VirtualBox-7.0.14-161095-Win.exe`.
2. Run it, accept the license, choose the install location, answer "Yes" to the two prompts that follow, click Install and then Finish. VirtualBox starts afterwards (or start it from the Start menu).

## Create the virtual machine

1. Create a new machine. Use an English name, and a storage folder on a drive with plenty of space: building both the Android and Linux SDKs for the TaishanPi 1M needs at least 400 GB.
2. Give the machine as much memory and as many CPU cores as the host allows (the green range of the sliders).
3. Create a virtual hard disk. The wiki uses 500 GB.

## Install Ubuntu

Download `ubuntu-18.04.6-desktop-amd64.iso` from one of these mirrors:

- USTC: [mirrors.ustc.edu.cn/ubuntu-releases](https://mirrors.ustc.edu.cn/ubuntu-releases/)
- Aliyun: [mirrors.aliyun.com/ubuntu-releases](https://mirrors.aliyun.com/ubuntu-releases/)
- Official (slow from China): [ubuntu.com/download](https://ubuntu.com/download)

Then:

1. Open the machine's Settings, go to Storage, select the empty optical drive and choose `ubuntu-18.04.6-desktop-amd64.iso`.
2. Network: set the adapter to Bridged Adapter. The virtual machine then gets its own address on the physical network, reaches the internet and can ping the Windows host and be pinged from it.

   :::note
   The wiki first described a two-adapter setup (one for internet, one for host-only traffic) and later withdrew it because one adapter kept dropping. Use a single bridged adapter.
   :::

3. Start the machine. Choose English, click Install Ubuntu, Continue, select Minimal installation, then "Erase disk and install Ubuntu", pick any region, and enter a user name and password.
4. When the installer asks to restart, remove the ISO (Devices, Optical Drives, remove disk from virtual drive; force unmount if asked) and restart.

## Shared clipboard

To copy and paste between Windows and the virtual machine:

1. In the machine's menu, set Shared Clipboard to Bidirectional.
2. Choose Insert Guest Additions CD image, run it, enter your password and wait for the installation to finish.
3. Restart the virtual machine.
