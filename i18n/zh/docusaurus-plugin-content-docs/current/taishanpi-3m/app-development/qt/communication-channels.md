---
title: Qt 开发的通信通道
sidebar_label: 通信通道
description: 在 Ubuntu 开发虚拟机与 JLCLab TaishanPi 3M 之间搭建 SSH、SCP 和 NFS 通道，加快 Qt 开发迭代。
---

# Qt 开发的通信通道 {#communication-channels-for-qt-development}

**适用于：** LCKFB Buildroot 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：通信通道](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/buildroot/communication-channels.html)

本文聚焦 JLCLab TaishanPi 3M 上 Qt 开发迭代场景下的通信通道配置，不是通用的板子连接教程。

## 开发环境架构 {#development-setup}

```text
Windows 11（主机）
  |
  +--- USB OTG (Type-C) -------------------- TaishanPi 3M 开发板
  |         ^ 串口调试、ADB（在 Windows 端操作）
  |
  +--- VMware 桥接网络 ---- Ubuntu 22.04（虚拟机，开发环境）
                                    |
                                    +--- 以太网（桥接同网段）-- TaishanPi 3M 开发板
                                              ^ SSH、SCP、NFS（在 Ubuntu 虚拟机中操作）
```

串口和 ADB 在 Windows 端操作，参见[调试串口](../../getting-started/interfaces/debug-serial.md)和 [ADB](../../getting-started/interfaces/adb.md)。

SSH、SCP、NFS 和交叉编译均在 Ubuntu 虚拟机中操作，是本文的重点。

## 前置条件 {#prerequisites}

1. 板子已烧录 Buildroot 系统，并已通过网线连接路由器。
2. 已通过串口确认板子的 IP 地址：在串口执行 `ip addr show eth0`，查看 `inet` 字段。

:::note
本章与 SDK 编译无依赖关系，可以在等待全量编译的同时进行。
:::

以太网配置：[以太网](../../getting-started/interfaces/ethernet.md)。

:::note
本文后续示例中，板子 IP 为 `192.168.1.100`，Ubuntu 虚拟机 IP 为 `192.168.1.200`，请替换为实际值。
:::

## 设置 root 密码（必须） {#set-a-root-password-required}

Buildroot 默认 root 为空密码，多数 SSH 客户端（包括 MobaXterm）会拒绝空密码连接。**在板子串口终端中执行**：

```bash
passwd
```

设置密码后，SSH、SCP 才能正常使用。

## SSH 连接 {#ssh-connection}

以下操作均在 **Ubuntu 虚拟机**中执行。

```bash
# 连接到板子测试，输入密码后能成功登录说明 SSH 通道配置正确
ssh root@192.168.1.100
```

### 配置免密登录（推荐） {#key-based-login-recommended}

```bash
# 生成密钥对（已有则跳过）
ssh-keygen -t ed25519 -C "dev"

# 将公钥推送到板子
ssh-copy-id root@192.168.1.100
```

若 `ssh-copy-id` 不可用，手动添加：

```bash
cat ~/.ssh/id_ed25519.pub | ssh root@192.168.1.100 \
  "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"
```

## SCP 文件传输 {#scp-file-transfer}

SCP 适合偶尔传输文件，在 **Ubuntu 虚拟机**中执行：

```bash
# 推送编译产物到板子
scp ./tspi-sysmonitor root@192.168.1.100:/root/

# 从板子拉取文件
scp root@192.168.1.100:/root/app.log ./
```

:::note
频繁改动时 SCP 效率较低，推荐使用 NFS。
:::

## NFS 共享（开发迭代首选） {#nfs-share-preferred-for-development}

板子直接挂载 Ubuntu 虚拟机上的目录，编译完成后无需传输，板子立即可以运行最新的可执行文件。

### Ubuntu 虚拟机配置 NFS Server {#nfs-server-on-the-ubuntu-virtual-machine}

```bash
# 安装
sudo apt update && sudo apt install nfs-kernel-server -y

# 创建共享目录
sudo mkdir -p /srv/nfs/qt-dev
sudo chown -R $USER:$USER /srv/nfs/qt-dev
```

编辑 `/etc/exports`，添加导出规则：

```text
/srv/nfs/qt-dev *(rw,sync,no_subtree_check,no_root_squash)
```

:::note
`*` 表示允许所有网段访问，适合开发环境。生产环境应限制为具体网段，如 `192.168.1.0/24`。`no_root_squash` 让板端 root 保持 root 权限，开发环境必需。
:::

应用配置：

```bash
sudo exportfs -ra
sudo systemctl restart nfs-kernel-server
showmount -e localhost
# 预期输出: /srv/nfs/qt-dev *
```

### 板子挂载 NFS {#mount-the-share-on-the-board}

```bash
mkdir -p /mnt/nfs
mount -t nfs -o nolock,vers=3 192.168.1.200:/srv/nfs/qt-dev /mnt/nfs
```

验证：`df -h | grep nfs`

若提示 `mount: unknown filesystem t'`，说明 Buildroot 镜像未包含 NFS 客户端，需在 `./build.sh bconfig` 中启用 `Target packages → Networking applications → nfs-utils`，然后重新编译烧录。

**开机自动挂载（可选）：**

```bash
echo "192.168.1.200:/srv/nfs/qt-dev /mnt/nfs nfs nolock,vers=3 0 0" >> /etc/fstab
```

:::note
确保板子启动时 Ubuntu 虚拟机的 NFS 服务已就绪，否则自动挂载失败会导致启动延迟。
:::

:::warning NFS 挂载卡住？检查网段
NFS 要求板子能主动连接 Ubuntu 虚拟机。如果板子和虚拟机不在同一网段（常见于通过 Windows 网络共享上网的场景），板子发出的 NFS 请求到不了虚拟机，mount 会一直卡住。

排查方法：在板子上 `ping` Ubuntu 虚拟机的 IP，ping 不通说明回程路由不通。解决方法：将 VMware 网络适配器改为桥接模式，桥接到板子所连的物理网卡，让两边在同一网段。
:::

## 通信方式对比 {#comparison}

| 方式 | 速度 | 典型用途 |
|---|---|---|
| SSH + SCP | 高 | 远程 shell、偶尔传文件 |
| NFS | 高 | 开发迭代首选，编译完即运行 |
| ADB | 中 | 网络不可用时的备选（Windows 端） |
| 串口 | 低 | 启动调试、获取 IP（Windows 端） |

## 下一步 {#next-step}

通信通道配置完成后，先获取[示例项目 tspi-sysmonitor](demo-project.md) 的源码，然后选择一种编译方式：

- **喜欢图形界面：** [Qt-Creator 集成开发](qt-creator-integration.md)（推荐新手）
- **喜欢终端操作或需要 CI/CD：** [命令行交叉编译](command-line-cross-compilation.md)

两种方式使用相同的工具链，编译产物完全一致，部署方式也相同。
