---
title: Add Qt to the Buildroot image
sidebar_label: Buildroot with Qt
description: Enable Qt5 in the Buildroot configuration of the LCKFB Linux SDK and build a Qt example.
---

# Add Qt to the Buildroot image

Applies to: the LCKFB Linux SDK with Buildroot, on an Ubuntu 22.04 build host. From the LCKFB wiki: [RK3566 configuration for Buildroot with Qt](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-rk3566-buildroot-add-qt.html).

Contributed to the LCKFB wiki by 今天敲代码了吗 &gt;&lt;.

[Qt5 on the TaishanPi 1M](./qt5.md#buildroot) covers the same steps in more detail.

## Configure Buildroot and build {#configure-buildroot-and-build}

1. In the SDK, select the board (option 3 for the JLCLab TaishanPi 1M in the wiki) and Buildroot:

   ```
   ./build.sh lunch && export RK_ROOTFS_SYSTEM=buildroot
   ```

2. Start a normal build. Do not use `sudo`; it causes permission problems.

   ```
   ./build.sh all
   ```

3. Watch the output. Once the Buildroot configuration file has been generated, stop the build with Ctrl+C.

4. In the SDK root:

   ```
   source buildroot/build/envsetup.sh
   ```

   For the RK3566, select `65`. If it reports that no configuration is available, the build was stopped too early; build again until the configuration file exists.

5. In the SDK root:

   ```
   make menuconfig
   ```

   ```

   在Target packages
   ->Graphic libraries and applications (graphic/text)
   ->QT5

   在QT5中添加所需的模块，一般gui module 、GIF support、JPEG support、PNG supoort 必选
   另外推荐将fontconfig support也选上
   ```

   That is: under Target packages -> Graphic libraries and applications (graphic/text) -> Qt5, enable the modules you need; gui module, GIF support, JPEG support and PNG support are usually required, and fontconfig support is recommended.

6. Save the configuration:

   ```
   make savedefconfig
   ```

7. Build:

   ```
   ./build.sh all
   ```

For permission errors during the full build, see the author's post [【RK3566泰山派】全编译出现权限问题解决方法](https://blog.csdn.net/T541132/article/details/137672292) (Chinese).

## Test Qt {#test-qt}

### Find qmake {#find-qmake}

After the build, qmake is in **buildroot/output/rockchip_rk3566/build/qt5base-5.15.2/bin**. Use this qmake for Qt programs. Prefix the SDK location, for example **/home/cc/tspi/linux/buildroot/output/rockchip_rk3566/build/qt5base-5.15.2/bin**.

### Build an example {#build-an-example}

**buildroot/output/rockchip_rk3566/build/qt5base-5.15.2/examples/widgets** contains many examples. The wiki builds **draganddrop**:

- cd draganddrop
- buildroot/output/rockchip_rk3566/build/qt5base-5.15.2/bin/qmake ./draganddrop.pro
- make

For `Unknown module(s) in QT: xxxx` errors with this qmake, see the author's post [使用buildroot系统的qmake编译QT出现Unknown module(s) in QT: xxxx 的错误解决方法](https://blog.csdn.net/T541132/article/details/138659995) (Chinese).
