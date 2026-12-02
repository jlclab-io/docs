---
title: Add packages to Buildroot
sidebar_label: Buildroot packages
description: Add existing Buildroot packages to the TaishanPi 3M Buildroot image through menuconfig in the LCKFB Linux SDK.
---

# Add packages to Buildroot

**Applies to:** LCKFB vendor SDK (Buildroot). Not applicable to Armbian (Armbian has its own build system). Source: [LCKFB wiki: Buildroot add packages](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/buildroot/package-addition.html)

How to add packages to the Buildroot image of the JLCLab TaishanPi 3M by selecting existing packages in menuconfig. The SDK must be set up first ([Buildroot SDK](./buildroot-sdk.md)).

## Open the Buildroot configuration {#open-the-buildroot-configuration}

Go to the `TaishanPi-3-Linux/` SDK root:

```bash
cd TaishanPi-3-Linux/
```

Write the Buildroot configuration:

```bash
./build.sh tspi_3m_rk3576_buildroot_defconfig
```

Open the menu:

```bash
./build.sh bconfig
```

After loading, a text menu similar to the kernel configuration opens.

## Find the package {#find-the-package}

Most third-party applications are in the submenus of:

- `Target packages`

Keys:

- Arrow keys: move the cursor up and down
- Enter: open a submenu
- Space: select or clear an option

## Select the package {#select-the-package}

On the package, press Space until it shows `[*]`. The package is then built and installed into the rootfs. For example, select a network tool or a diagnostic tool.

If a dependency of the package is not met, the menu says so; select the dependency first.

:::tip
Press `/` in the menu to open the search box, then enter the configuration name of the package to jump to it.
:::

## Save and build {#save-and-build}

Press `Esc` to go back up, then choose:

- `Save` to save the configuration. The script updates `TaishanPi-3-Linux/buildroot/configs/rockchip_rk3576_defconfig`.

After leaving the menu, run the full build:

```bash
./build.sh all
```

Buildroot downloads the sources of the new packages, builds them and adds them to the root file system image.
