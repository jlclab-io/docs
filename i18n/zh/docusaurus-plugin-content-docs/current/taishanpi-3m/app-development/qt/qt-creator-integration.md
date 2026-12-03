---
title: Qt-Creator 集成开发
sidebar_label: Qt-Creator 集成开发
description: 在 Qt-Creator 19.0.0 中为 JLCLab TaishanPi 3M 配置 Buildroot 交叉编译器、调试器、Qt 版本和远程设备组成的 Kit。
---

# Qt-Creator 集成开发 {#qt-creator-integration}

**适用于：** LCKFB Buildroot 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：Qt-Creator 集成开发](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/buildroot/qt-creator-integration.html)

## 概述 {#overview}

Qt-Creator 是 Qt 官方的跨平台 IDE，集代码编辑、构建、调试和部署于一体。在嵌入式开发中，它的核心是 **Kit（套件）机制**：在 Kit 中配置交叉编译器、调试器和 Qt 版本后，在开发机（Ubuntu 虚拟机）上编写的代码可以交叉编译成在 JLCLab TaishanPi 3M 上运行的 ARM64 二进制文件。

本章基于 [Qt 编译环境](qt-environment.md)构建的软件栈，在 Qt-Creator 19.0.0 中创建 Buildroot 交叉编译 Kit。

| Kit | 编译器 | Qt 版本来源 |
|---|---|---|
| RK3576 Buildroot Qt5 | Buildroot GCC 12.4.0 | Buildroot 编译产物中的 qmake |

:::note
**前置条件：** 已按照 [Qt 编译环境](qt-environment.md)完成环境构建。
:::

## 安装 Qt-Creator 19.0.0 {#install-qt-creator-1900}

### 获取安装包 {#get-the-installer}

从 [Qt 下载页面](https://download.qt.io/official_releases/qtcreator/19.0/19.0.0/)获取：

```text
qt-creator-opensource-linux-x86_64-19.0.0.run
```

Qt-Creator 社区版免费使用，可以直接下载安装包。

### 安装步骤 {#install}

:::tip Qt 账号
请提前在 [Qt 官网](https://www.qt.io/)注册一个 Qt 账号。安装过程中会提示登录，用该账号登录即可，无需订阅任何付费服务。
:::

在桌面找到 `qt-creator-opensource-linux-x86_64-19.0.0.run`，右键选择 `Run` 或 `Run as a program` 运行安装包。

安装向导中所有选项保持默认，依次点击 Next、Install 完成安装，默认安装目录为 `~/qtcreator-19.0.0/`。

### 系统依赖 {#system-dependencies}

安装完成后，在软件列表中启动 `Qt Creator`。

如果启动时提示缺少共享库，安装以下依赖：

```bash
sudo apt update && \
sudo apt install libxcb-xinerama0 libgl1-mesa-glx libxcb-cursor0 \
                 libfontconfig1 libxkbcommon-x11-0 libncursesw5 \
                 libpython2.7
```

## 配置编译器 {#configure-the-compiler}

**菜单路径：** Edit → Preferences → Kits → Compilers → Add → GCC → C

| 配置项 | 值 |
|---|---|
| Name | `RK3576 Buildroot GCC` |
| Compiler path | `/home/lckfb/TaishanPi-3-Linux/buildroot/output/rockchip_rk3576/host/bin/aarch64-buildroot-linux-gnu-gcc` |

点击 **Apply** 保存。Qt-Creator 会自动检测同目录下的 C++ 编译器（`aarch64-buildroot-linux-gnu-g++`）并添加，无需手动重复添加。

:::danger 不要手动添加 C++ 编译器
Qt-Creator 19.0.0 检测到重复编译器时会弹出 "Duplicate compilers detected" 提示，随后**整个程序崩溃退出**。只需添加 C 编译器，C++ 编译器由 Qt-Creator 自动识别。

如果已经触发崩溃，重新打开 Qt-Creator 即可，重复的编译器条目不会被保存。
:::

Abi 列应显示 `aarch64-linux-generic-...`，路径右侧显示绿色对勾表示识别成功。点击 **Apply** 保存。

## 配置 Debugger {#configure-the-debugger}

**菜单路径：** Edit → Preferences → Kits → Debuggers → Add

| 配置项 | 值 |
|---|---|
| Name | `RK3576 GDB` |
| Path | `/home/lckfb/TaishanPi-3-Linux/prebuilts/gcc/linux-x86/aarch64/gcc-arm-10.3-2021.07-x86_64-aarch64-none-linux-gnu/bin/aarch64-rockchip1031-linux-gnu-gdb` |

:::note
如果 Qt-Creator 提示无法识别 GDB 类型，是因为该 GDB 依赖旧版库。执行以下命令安装：

```bash
sudo apt install -y libncursesw5 libpython2.7
```
:::

点击 **Apply** 保存。

:::tip 关于 GDB 来源
Buildroot 默认不编译交叉 GDB，使用 SDK 预置的 GDB 即可。详见 [GDB 远程调试](deployment-and-debugging.md#gdb-remote-debugging)。
:::

## 配置 Qt Version {#configure-the-qt-version}

**菜单路径：** Edit → Preferences → Kits → Qt Versions → Add

在文件选择对话框中导航到 Buildroot 构建输出的 qmake：

```text
/home/lckfb/TaishanPi-3-Linux/buildroot/output/rockchip_rk3576/host/bin/qmake
```

点击 **Apply** 保存。Qt-Creator 会自动识别 Qt 版本号（5.15.11）并显示在列表中。

:::note
此路径在 Buildroot 编译完成后才存在。
:::

## 创建 Kit {#create-the-kit}

**菜单路径：** Edit → Preferences → Kits → Kits → Add

| 配置项 | 值 |
|---|---|
| Name | `RK3576 Buildroot Qt5` |
| Compiler: C | `RK3576 Buildroot GCC` |
| Compiler: C++ | `RK3576 Buildroot G++`（自动检测生成） |
| Debugger | `RK3576 GDB` |
| Qt version | `Qt 5.15.11 (host)`（上一步添加的） |
| CMake Tool | 系统 cmake（`/usr/bin/cmake`） |
| Sysroot | `/home/lckfb/TaishanPi-3-Linux/buildroot/output/rockchip_rk3576/host/aarch64-buildroot-linux-gnu/sysroot` |

在 Kit 下方的 **CMake Configuration** → **Change** → **Additional CMake options** 中填入：

:::note
如果用户名不是 `lckfb`，请将路径中的 `lckfb` 替换为实际用户名。
:::

```text
-DCMAKE_TOOLCHAIN_FILE=/home/lckfb/TaishanPi-3-Linux/buildroot/output/rockchip_rk3576/host/share/buildroot/toolchainfile.cmake
```

点击 **Apply**。然后回到 Kits 页面，再次点击 **Apply** 保存整个 Kit 配置。

## 配置远程设备 {#configure-the-remote-device}

Qt-Creator 通过 `Remote Linux Device` 管理 SSH 连接，用于后续的部署和远程调试。

**菜单路径：** `Edit` → `Preferences` → `Devices` → `Add` → `Remote Linux Device`

按向导填写：

| 配置项 | 值 |
|---|---|
| Name | `TaishanPi3M Board` |
| Host name | 板子 IP 地址 |
| Username | `root` |
| Authentication | SSH Key |

填写完成后进入 **Key Deployment** 页面。在[通信通道](communication-channels.md)中已经从虚拟机把 SSH 公钥推送到板子（`ssh-copy-id`），这里再点击一次 `Deploy Public Key` 推送公钥，确保 SSH 连接正常。

点击 **Finish** 验证连接，显示 "**Device test finished successfully**" 表示配置正确。

最后回到 **Devices** 页面，点击 **Apply** 保存。

## 创建项目并编译 {#create-and-build-a-project}

**菜单路径：** `File` → `New Project...` → `Qt Widgets Application`

步骤：

1. 创建项目，命名为 `tspi-sysmonitor`，选择合适的存储路径。
2. Build System 选择 **CMake with Qt 5 Compatibility**。
3. Translations 页面保持默认。
4. Kit Selection 页面只勾选 `RK3576 Buildroot Qt5`。
5. 一路 Next 到 Finish，Qt-Creator 会自动生成 CMakeLists.txt 和 .pro 文件。

等待项目创建完成。

编译快捷键 **Ctrl+B**。

编译完成后验证产物架构：

```bash
file tspi-sysmonitor/build/RK3576_Buildroot_Qt5-Debug/tspi-sysmonitor
# 预期: ELF 64-bit LSB executable, ARM aarch64 ...
```

若显示 `x86-64`，说明 Kit 的编译器配置有误，需回到[配置编译器](#configure-the-compiler)检查。

## 远程调试配置（可选） {#remote-debugging-optional}

:::note
远程调试不急于配置，建议在开发初期先验证编译和部署流程，熟悉后再配置。远程调试需要在板子上启动 gdbserver，并确保开发机（Ubuntu 虚拟机）与板子网络连通。
:::

远程调试使用 gdbserver：开发机（Ubuntu 虚拟机）上的 Qt-Creator 通过 TCP 连接板端调试服务。

### 板端启动 gdbserver {#start-gdbserver-on-the-board}

```bash
# 在板子上执行
gdbserver :2345 /root/tspi-sysmonitor
```

输出 `Listening on port 2345` 表示就绪。

:::note
若板子没有 gdbserver，在 menuconfig 中启用 `BR2_PACKAGE_GDB_SERVER=y` 后重新构建。
:::

### Qt-Creator 连接 {#connect-from-qt-creator}

**菜单路径：** Debug → Start Debugging → Attach to Running Debug Server

| 配置项 | 值 |
|---|---|
| Kit | `RK3576 Buildroot Qt5` |
| Host address | 板子 IP 地址 |
| Server port | `2345` |
| Local executable | 开发机（Ubuntu 虚拟机）构建目录中的二进制文件路径 |

点击 **Start Debugging**，Qt-Creator 切换到调试视图，可设置断点、单步执行、查看变量。

:::note
调试版本需保留符号（CMake Debug 模式默认包含 `-g`），不要对二进制执行 strip。
:::

## 常见问题 {#troubleshooting}

**Q1：编译产物是 x86-64 而非 ARM64**

Kit 的编译器配置错误，确认 C/C++ 编译器选择的是 `RK3576 Buildroot GCC/G++` 而非开发机编译器。

**Q2：CMake 配置时找不到 Qt5**

在 Kit 的 Additional CMake options 中添加：

```text
-DCMAKE_PREFIX_PATH=/home/lckfb/TaishanPi-3-Linux/buildroot/output/rockchip_rk3576/staging/usr/lib/cmake
```

**Q3：qmake 路径不存在**

`buildroot/output/rockchip_rk3576/host/bin/qmake` 在 Buildroot 编译完成后才会生成，需先完成 Buildroot 构建。

**Q4：gdbserver 无法连接**

检查板子防火墙是否放行 2345 端口，以及开发机（Ubuntu 虚拟机）与板子是否在同一网段。可用 `telnet <板子IP> 2345` 测试端口连通性。

**Q5：Qt-Creator 启动时闪退或报 xcb 错误**

安装[系统依赖](#system-dependencies)中列出的依赖包，或尝试以 `-platform xcb` 参数启动 Qt-Creator。

## 下一步 {#next-step}

如果更喜欢命令行方式，可以查看[命令行交叉编译](command-line-cross-compilation.md)；否则直接进入[部署运行调试](deployment-and-debugging.md)。
