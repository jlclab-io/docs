---
title: Buildroot SDK
sidebar_label: Buildroot SDK
description: Get the LCKFB Linux SDK for the TaishanPi 3M, build the Buildroot update.img and rebuild only the kernel boot.img.
---

# Buildroot SDK

**Applies to:** LCKFB Buildroot SDK, not applicable to Armbian · **Source:** [LCKFB wiki: Buildroot system SDK](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/buildroot/sdk-setup.html), [LCKFB wiki: Buildroot image build](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/buildroot/image-compilation.html), [LCKFB wiki: Buildroot kernel build](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/buildroot/kernel-compilation.html)

How to get the Linux SDK for the JLCLab TaishanPi 3M, build a complete Buildroot image, and rebuild only the kernel.

:::info
Buildroot, Debian 12 and Ubuntu 24 share one SDK. A single Linux SDK contains all three systems; the configuration selected at build time decides which one is built. See also [Debian 12 SDK](./debian12-sdk.md) and [Ubuntu 24 SDK](./ubuntu24-sdk.md).
:::

All commands run on an Ubuntu 22.04 host; see [Build host setup](./host-setup.md).

## Get the SDK {#get-the-sdk}

There are two ways to get the SDK sources:

1. (Recommended) Sync the sources from the [GitHub repository](https://github.com/jlckfb/TaishanPi-manifests) or the [Gitee repository](https://gitee.com/taishanpi/TaishanPi-manifests) with the `repo` tool, then build and develop locally.
2. (Fallback) Download the SDK archive from the cloud drive (see [Downloads](../downloads.md)), extract it and use it locally.

### Method 1: sync from the remote repository {#method-1-sync-from-the-remote-repository}

Install the dependencies:

```bash
sudo apt update && sudo apt install -y sudo curl ssh
```

Allow `sudo` without a password:

```bash
sudo sed -i -e '/\%sudo/ c \%sudo ALL=(ALL) NOPASSWD: ALL' /etc/sudoers && \
  sudo usermod -a -G sudo $USER
```

Change to the directory that will hold the SDK and run:

```bash
curl -fsSL https://wiki.lckfb.com/storage/scripts/TaishanPi-manifests/install | bash -s -- -b linux/tspi-3-260402 -m github
```

:::tip
If GitHub is slow or unreachable from China, replace `-m github` at the end of the command with `-m gitee` to use the Gitee mirror in China.
:::

The script installs the tools and sets the environment variables. When it asks whether to sync the sources, answer `y`. When it finishes, the SDK sources are in the `TaishanPi-3-Linux/` folder in the current directory.

### Method 2: download the SDK archive {#method-2-download-the-sdk-archive}

#### Download the archive {#download-the-archive}

Download the Linux SDK from the cloud drive (see [Downloads](../downloads.md)). The date in the archive name changes with each release; a newer version may be there.

To download straight into the virtual machine, map its share in Windows with Samba first ([Share files with Samba](./host-setup.md#share-files-with-samba)).

#### Check the MD5 sums {#check-the-md5-sums}

The SDK is split into several parts (aa, ab, ac...). If any part is damaged during download or transfer, extraction fails. Check them:

```bash
md5sum -c file_*_md5sum.txt
```

Every file must report `OK`. Download any part that fails again.

#### Extract the SDK {#extract-the-sdk}

When all parts are `OK`, extract:

```bash
cat $(ls -1 TaishanPi_3_rk3576_*_sdk_*.tar.gz?? | sort) | pigz -d | sudo tar -xvpf -
```

This creates the `TaishanPi-3-Linux/` folder.

#### Sync the SDK sources {#sync-the-sdk-sources}

Enter the folder:

```bash
cd TaishanPi-3-Linux/
```

All sources are recorded in the `.repo` folder; each git project is managed by `repo`. The `tspi-sdk-init.sh` script sets up the host and checks out the sources. It installs the tools and dependencies the SDK needs, so once it finishes without errors the build can start:

```bash
sudo ./tspi-sdk-init.sh
```

When it asks whether to sync, press `y`. When the sync is done, the sources are in `TaishanPi-3-Linux/`.

## Build the image {#build-the-image}

:::info Host requirements
Minimum host for building Buildroot:

- `8-core CPU`
- `16 GB RAM`
- `120 GB+ storage`

Smaller hosts were not tried by LCKFB and may fail with unexplained errors.

- Host system: `Ubuntu22.04`
:::

:::info SDK facts
- Linux kernel version: `6.1.99`
- Device tree: `tspi-3m-rk3576`
- Kernel configuration: `rockchip_linux_defconfig`
:::

**0. Go to the SDK root:**

```text
lipeng@host:~/workspace/linux-build/TaishanPi-3-Linux$ ls
Copyright_Statement.md  app       buildroot  device  envsetup.sh  hal     kernel-6.1  rkbin       rtos   tspi-sdk-init.sh  yocto
Makefile                build.sh  debian     docs    external     kernel  prebuilts   rkflash.sh  tools  u-boot
```

**1. Select the Buildroot configuration:**

```bash
./build.sh lunch
```

The menu lists the configurations; enter the number of one. Buildroot is `2. tspi_3m_rk3576_buildroot_defconfig`.

```text
$ ./build.sh lunch
...
Pick a defconfig:

1. rockchip_defconfig
2. tspi_3m_rk3576_buildroot_defconfig
3. tspi_3m_rk3576_debian_bookworm_desktop_defconfig
4. tspi_3m_rk3576_ubuntu_noble_gnome_defconfig
5. tspi_3m_rk3576_ubuntu_noble_xubuntu_defconfig
Which would you like? [1]: 2
```

This writes the settings of `tspi_3m_rk3576_buildroot_defconfig` to `output/.config` for the build. `./build.sh help` lists the other commands.

**2. Build everything:**

```bash
./build.sh all
```

This runs the build steps selected by `output/.config` and produces the complete `update.img`. `./build.sh help` lists the other commands.

**3. Result:**

The `update.img` image is under `rockdev/`. Flash it as described in [Full image](../getting-started/install-system.md#full-image).

## Build the kernel {#build-the-kernel}

Rebuilding the whole SDK takes a long time. After changing only kernel files, build the kernel alone into a `boot.img` and flash only that image as described in [Partition images](../getting-started/install-system.md#partition-images).

**0. Go to the `TaishanPi-3-Linux/` SDK root:**

```bash
cd TaishanPi-3-Linux/
```

**1. Select the Buildroot configuration:**

```bash
./build.sh tspi_3m_rk3576_buildroot_defconfig
```

**2. Build the kernel:**

```bash
./build.sh kernel
```

**3. Result:**

The new `boot.img` is in `kernel-6.1/`. Flash it alone as described in [Partition images](../getting-started/install-system.md#partition-images).

:::tip
`./build.sh help` lists the other commands the script defines.
:::
