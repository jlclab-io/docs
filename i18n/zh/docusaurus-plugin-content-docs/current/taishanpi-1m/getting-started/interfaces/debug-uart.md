---
title: TaishanPi 1M 调试串口
sidebar_label: 调试串口
description: 给 JLCLab TaishanPi 1M 的调试串口接 USB 转串口模块，用 1500000 波特率打开串口终端，并通过 SSH 登录。
---

# 调试串口 {#debug-uart}

适用于：串口控制台（引导程序和内核日志）与系统无关。SSH 步骤是在 LCKFB 官方 Ubuntu 镜像上写的，
未在 Armbian 上公开测试，Armbian 另有 [SSH 指南](/system-usage/ssh)。来源：LCKFB wiki
[调试工具使用教程](https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/debug-tools-use.html)。

## 接口和线材 {#connector-and-cable}

JLCLab TaishanPi 1M 有一个标着 DEBUG 的调试接口，是 GH1.25 4P 端子。wiki 给出的 4 个引脚是
GND、TX、RX 和 VCC。

这个接口的 VCC 直接连到板子的 5 V，所以不要接。只把 TX、RX 和 GND 接到 USB 转串口模块。

比较方便的做法是买 GH1.25 4P 单头端子线，另一端的线头压上杜邦端子接模块。

:::warning 波特率
串口参数为 **1500000 波特率**、8N1。先确认 USB 转串口模块支持 1500000 或更高的波特率，很多模块不支持。
:::

## 串口终端 {#serial-terminal}

LCKFB 介绍了两款终端软件。

### Electerm {#electerm}

[electerm](https://github.com/electerm/electerm) 是开源的 SSH 和串口终端。从它的
[发布页](https://github.com/electerm/electerm/releases)下载（Windows 用 `win-x64-installer.exe`），
或从 [electerm.html5beta.com](https://electerm.html5beta.com/) 下载。

1. 新建连接，类型选串口。
2. 选择模块对应的 COM 口。
3. 波特率设为 1500000。波特率不对会乱码或没有输出。
4. 连接后即可看到板子的日志。

### MobaXterm {#mobaxterm}

从 [mobaxterm.mobatek.net](https://mobaxterm.mobatek.net/download.html) 下载。

1. 以管理员身份打开 MobaXterm。
2. 新建会话，选 Serial。
3. 选择模块的 COM 口。
4. 在波特率框里直接输入 1500000。下拉列表里没有这个值，要手动输入。
5. 点 OK。会打开一个空白窗口，按回车就出现提示符。

## SSH {#ssh}

SSH 需要板子有网络：USB 共享网络（[RNDIS](../../app-development/usb-rndis-network.md)）、
扩展板网口或 Wi-Fi。下面的步骤在板子上通过串口执行，需要能上网。

1. 安装 SSH 客户端和服务器：

   ```bash
   sudo apt-get update
   sudo apt-get install openssh-client
   sudo apt-get install openssh-server
   ```

2. 检查是否在运行：

   ```bash
   ps -e|grep ssh
   ```

   应能看到 `sshd` 和 `ssh-agent`。没有 `sshd` 说明服务器没安装或没启动。只缺 `ssh-agent` 时用下面的命令启动：

   ```bash
   eval ssh-agent
   ```

3. 可选：修改端口。打开配置文件：

   ```bash
   vim /etc/ssh/sshd_config
   ```

   删掉 `Port` 前面的 `#`，改成想要的端口号。默认是 22；LCKFB 建议不要小于 6000，示例里用的是 8080。
   wiki 还在这个文件里取消注释了另一行，但只在截图里给出。

4. 重启 SSH 服务：

   ```bash
   sudo /etc/init.d/ssh restart
   ```

5. 查看板子的 IP 地址：

   ```bash
   sudo ifconfig
   ```

   用 USB 共享网络时网口是 `usb0`，LCKFB 示例中的地址是 192.168.137.190。`lo`（127.0.0.1）是本机回环地址，
   不能从外部访问。

6. 在电脑上用这个地址和端口新建 SSH 会话，用户名 `root`，密码 `lckfb`（输入时不显示）。

电脑必须能 ping 通板子。ping 不通时检查两者是否在同一局域网、是否被防火墙拦截。

### 用 SSH 连接编译虚拟机 {#ssh-to-a-build-virtual-machine}

同样的软件也能连接 Linux 编译虚拟机。在虚拟机上安装并启动 SSH 服务，再查看 IP：

```bash
apt-get update

sudo apt-get install openssh-client
sudo apt-get install openssh-server
```

```bash
/etc/init.d/ssh start
```

```bash
sudo ps -e | grep ssh
```

```bash
ifconfig
```

在 electerm 里新建连接，填入虚拟机的 IP、用户名和密码，其他保持默认，测试后连接。
