---
title: 在 Buildroot 镜像中添加 Qt
sidebar_label: Buildroot 添加 Qt
description: 在 LCKFB Linux SDK 的 Buildroot 配置中启用 Qt5，并编译 Qt 示例。
---

# 在 Buildroot 镜像中添加 Qt {#add-qt-to-the-buildroot-image}

**适用于：** 使用 Buildroot 的 LCKFB Linux SDK，编译主机为 Ubuntu 22.04 · **来源：** [LCKFB wiki：RK3566配置buildroot添加QT](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-rk3566-buildroot-add-qt.html)

由 今天敲代码了吗 &gt;&lt; 贡献到 LCKFB wiki。

[TaishanPi 1M 上的 Qt5](./qt5.md#buildroot) 对同样的步骤有更详细的说明。

## 配置 Buildroot 并编译 {#configure-buildroot-and-build}

1. 在 SDK 中选择板子（wiki 中 JLCLab TaishanPi 1M 选 3）和 Buildroot：

   ```
   ./build.sh lunch && export RK_ROOTFS_SYSTEM=buildroot
   ```

2. 正常编译，不要加 `sudo`，否则会出现各种权限问题：

   ```
   ./build.sh all
   ```

3. 留意输出，看到 Buildroot 配置文件已生成后，按 Ctrl+C 取消编译。

4. 在 SDK 根目录下执行：

   ```
   source buildroot/build/envsetup.sh
   ```

   RK3566 选 `65`。如果报错说没有可选的配置文件，说明取消得太早，需要重新编译，等配置文件生成。

5. 在 SDK 根目录下执行：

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

   即在 Target packages -> Graphic libraries and applications (graphic/text) -> Qt5 中启用需要的模块；gui module、GIF support、JPEG support、PNG support 一般必选，建议也选上 fontconfig support。

6. 保存配置：

   ```
   make savedefconfig
   ```

7. 编译：

   ```
   ./build.sh all
   ```

全编译出现权限问题时，见作者的文章[【RK3566泰山派】全编译出现权限问题解决方法](https://blog.csdn.net/T541132/article/details/137672292)。

## 测试 Qt {#test-qt}

### 查找 qmake {#find-qmake}

编译完成后，qmake 位于 **buildroot/output/rockchip_rk3566/build/qt5base-5.15.2/bin**。编译 Qt 程序要用这里的 qmake。前面加上 SDK 所在位置，例如 **/home/cc/tspi/linux/buildroot/output/rockchip_rk3566/build/qt5base-5.15.2/bin**。

### 编译示例程序 {#build-an-example}

**buildroot/output/rockchip_rk3566/build/qt5base-5.15.2/examples/widgets** 下有很多示例程序，wiki 编译的是 **draganddrop**：

- cd draganddrop
- buildroot/output/rockchip_rk3566/build/qt5base-5.15.2/bin/qmake ./draganddrop.pro
- make

用这个 qmake 编译时出现 `Unknown module(s) in QT: xxxx` 错误，见作者的文章[使用buildroot系统的qmake编译QT出现Unknown module(s) in QT: xxxx 的错误解决方法](https://blog.csdn.net/T541132/article/details/138659995)。
