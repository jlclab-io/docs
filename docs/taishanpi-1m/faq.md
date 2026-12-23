---
title: TaishanPi 1M FAQ
sidebar_label: FAQ
description: Common questions about the JLCLab TaishanPi 1M.
---

# TaishanPi 1M FAQ

Faults and what to do: [Troubleshooting](../troubleshooting.md).

## Where is the Ethernet port?

The JLCLab TaishanPi 1M has none on the board. Ethernet, USB 3.0 and SATA
come out on the 39-pin connector on the bottom and need an expansion
board ([interfaces](./index.md#interfaces)).

## Are the header pins 5 V tolerant?

No. LCKFB warns that the GPIO pins take at most 3 V. See the
[pinout](./hardware/index.md#40-pin-header).

## Serial console settings

1500000 baud, 8N1 ([hardware](./getting-started/interfaces/debug-uart.md)).

## Recovering a board that no longer boots

1. Put it in [MaskROM mode](./getting-started/maskrom.md#maskrom-mode). This
   works whatever is on the eMMC.
2. Write a system again: [Armbian](./getting-started/quick-start.md#armbian-on-the-emmc)
   or a [vendor image](./getting-started/install-system.md#emmc-over-usb).

## Does Windows run on it?

Yes, with a community UEFI firmware: [steps](./other-systems/uefi.md#windows-11-on-arm).

## The open-source PCB project cannot be saved

LCKFB filters and locks the published project after each release, to
prevent accidental edits. Enable all items in the filter to edit it. The
public project has no save rights for other users: use "Save As" to copy
it into your own project folder, then edit the copy
([open-source hardware](./hardware/open-source-hardware.md)).

## Does Armbian support feature X?

The [device tree status](./armbian/index.md#device-tree-status) shows which
features Armbian's kernels enable and have drivers for; that is a static
analysis, not a test. Hardware tests reported to Armbian are
listed under [tested on hardware](./armbian/index.md#test-status).

## Vendor images and SDK

The answers below come from the LCKFB wiki
[FAQ](https://wiki.lckfb.com/zh-hans/tspi-rk3566/question/) and apply to the
LCKFB vendor images and SDK. They are not tested on Armbian.

### Which cameras fit the board?

LCKFB recommends camera modules in the camera section of its
[Android guide](./other-systems/android/index.md), among them an OV5695 MIPI
camera.

### The OV5695 picture is green under Ubuntu

The camera tuning (IQ) files do not take effect in the Ubuntu image. Get
`camera_engine_rkaiq_rk3566.deb` from the [download center](./downloads.md),
folder `第11章.【立创·泰山派】常见问题` -> `ubuntu系统摄像头发绿`, copy it to
the board and install it:

```bash
adb push camera_engine_rkaiq_rk3566.deb /
```

```bash
dpkg -i camera_engine_rkaiq_rk3566.deb
```

```bash
reboot
```

### The OV5695 video stutters under Ubuntu

Recording runs at about 2 frames per second. The vendor's fix edits
`etc/profile.d/gst.sh` and keeps only one line of it, shown in the wiki only
as a screenshot; see the
[wiki answer](https://wiki.lckfb.com/zh-hans/tspi-rk3566/question/). Reboot
afterwards.

### The flashing tool says the boot image exceeds the flash size

When writing the boot partition on its own, enable the tool's option to
force writing by address.

### The flashing tool reports a device type mismatch and stops

The board is not in download mode: the tool still sees an ADB device. Put
the board into [Loader mode](./getting-started/maskrom.md#loader-mode).

### Downloading the boot loader fails

See [when the download fails](./getting-started/maskrom.md#when-the-download-fails).

### No audio over HDMI in Android

LCKFB provides a separate Android image with HDMI audio output, linked from
the [wiki answer](https://wiki.lckfb.com/zh-hans/tspi-rk3566/question/).

### Ubuntu desktop: log in automatically

Create `/etc/lightdm/lightdm.conf`:

```bash
sudo vim /etc/lightdm/lightdm.conf
```

with this content:

```ini
[Seat:*]
autologin-guest=false
autologin-user=lckfb
autologin-user-timeout=0
```

`[Seat:*]` applies the settings to all seats, `autologin-guest=false`
disables guest login, `autologin-user=lckfb` logs in the user `lckfb`, and
`autologin-user-timeout=0` logs in without delay. Save, then reboot:

```bash
sudo reboot
```

### Ubuntu 22.04 build host: multiple definition errors in mksquashfs.h {#ubuntu-22-04-build-host-multiple-definition-errors-in-mksquashfs-h}

Contributed by yooyangby. On an Ubuntu build host with GCC 10 or later, building
Buildroot or recovery fails with "multiple definition" errors for
`bwriter_buffer` in `mksquashfs.h`. Declaring the two global variables
`extern` in that file under `output` works, but `build.sh cleanall`
removes it again. A lasting fix is to build with GCC/G++ 9 (the
contributor tested only version 9; see
[this guide](https://www.cnblogs.com/ywb123/p/16660711.html)). List the
available versions with:

```bash
apt-cache policy gcc-*
```

### The Android build fails with memory errors

If the environment is set up correctly and the log shows no clear error,
the build host is short of memory.

1. Build with fewer jobs, for example `-j8` instead of `-j32`.
2. Or enlarge the swap file. Check the current size:

   ```bash
   free -m
   ```

   Turn the swap file off, resize it, set it up and turn it on again:

   ```bash
   sudo swapoff /swapfile
   sudo fallocate -l <new-size> /swapfile
   sudo mkswap /swapfile
   sudo swapon /swapfile
   ```

   The vendor's sizing guide: RAM up to 4 GB, swap at least 4 GB; 4 to 16 GB,
   at least 8 GB; 16 to 64 GB, at least 16 GB; 64 to 256 GB, at least 32 GB.
   Above 16 GB of RAM, 0.5 to 1 times the RAM size is common; the vendor's
   example sets 64 GB of swap for 128 GB of RAM (`sudo fallocate -l 64G /swapfile`).

See also [building Android with 8 GB of RAM](./low-level-dev/android-build-8gb-ram.md).

### The Android build fails with a git_info.h error {#the-android-build-fails-with-a-git-info-h-error}

Most likely the build machine is short of memory. Give the virtual machine
at least 16 GB.

### MaskROM writes fail on new boards

See [updating MiniLoaderAll.bin](./low-level-dev/miniloader-update.md).

### Vendor technical support

The vendor's English wiki lists its technical support address as
[jlc_lckfb@163.com](mailto:jlc_lckfb@163.com), with a response within 24
business hours ([help and support](https://wiki.lckfb.com/en/tspi-rk3566/contact-support.html)).
