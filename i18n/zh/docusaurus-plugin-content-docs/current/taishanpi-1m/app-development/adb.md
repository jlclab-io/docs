---
title: ADB
sidebar_label: ADB
description: 在 Windows 电脑上安装 ADB，并用它操作运行 LCKFB 官方镜像的 TaishanPi 1M。
---

# ADB {#adb}

适用于：LCKFB 官方 Android 镜像，电脑为 Windows 10。ADB 在 LCKFB 的 Buildroot、Debian、Ubuntu 镜像上同样可用。来源：LCKFB wiki [ADB安装与使用教程](https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/adb-install-use.html)。

ADB（Android Debug Bridge）是 Google 开发的命令行工具，用于和 Android 设备通信、调试，是 Android SDK 的一部分。它可以：

- 列出已连接设备，安装、卸载应用，复制文件；
- 启动、停止应用，查看日志，监视 CPU 和内存；
- 在电脑和设备之间传输文件；
- 打开设备上的 shell；
- 截图和录屏；
- 在设备和电脑之间转发端口；
- 重启、关机、进入恢复模式。

ADB 是为 Android 开发的，但 JLCLab TaishanPi 1M 的 LCKFB Buildroot、Debian、Ubuntu 镜像也带有 ADB。

## 准备工作 {#what-you-need}

- 一台 Windows 10 电脑。wiki 基于它编写，LCKFB 未测试其他系统。
- 已烧录 Android 镜像的 TaishanPi 1M。
- ADB 工具包。

## 在 Windows 上安装 {#install-on-windows}

1. 从 LCKFB 网盘（[资料下载](../downloads.md)）下载：`第07章.【立创·泰山派】开发工具` -> `platform-tools_r33.0.3-windows.zip`。（资料下载页列出的该目录内容是 `platform-tools_r33.0.3-linux.zip`；Windows 上请用 Windows 版。）
2. 解压，例如解压到 `D:\`。记住路径，后面添加环境变量要用。
3. 在文件资源管理器中打开解压后的目录，在地址栏输入 `cmd` 回车，即在该目录打开命令行窗口。
4. 运行 `adb.exe help`，能输出版本和帮助信息即表示 ADB 正常。

要在任意目录使用 `adb`，把它加入 `Path`：

1. 右键点击开始按钮，选择“系统”。
2. 依次点击“高级系统设置”“环境变量”。
3. 在系统变量中选中 `Path`，点击“编辑”。
4. 点击“新建”，填入 `adb.exe` 所在目录。
5. 点击“确定”保存。新开一个命令行窗口（之前打开的窗口不会同步环境变量），运行 `adb help`。

## 连接板子 {#connect-the-board}

1. 用 USB-C 数据线把板子连到电脑。线必须带数据功能，不能是纯充电线。电脑 USB 口供电不足时，用 PD 诱骗电源小板补电。
2. Android 中需打开 USB 调试，LCKFB 镜像默认已打开。手动打开方法：Settings -> About tablet -> 连续点击 Build number 打开开发者模式 -> 返回进入 System -> Advanced -> 打开 USB debugging。
3. 电脑设备管理器中能找到 `Android ADB Interface` 设备。

## 常用命令 {#commands}

最好的参考是 [ADB 官方文档](https://android.googlesource.com/platform/packages/modules/adb/+/refs/heads/master/docs/user/adb.1.md)。和大多数命令行工具一样，`adb help` 会列出所有参数，工具不会用时先 help 一下：

<details>
<summary><code>adb help</code> 输出</summary>

```

C:\Users\win>adb help
Android Debug Bridge version 1.0.41
Version 34.0.1-9680074
Installed as D:\platform-tools\adb.exe
global options:
 -a                       listen on all network interfaces, not just localhost
 -d                       use USB device (error if multiple devices connected)
 -e                       use TCP/IP device (error if multiple TCP/IP devices available)
 -s SERIAL                use device with given serial (overrides $ANDROID_SERIAL)
 -t ID                    use device with given transport id
 -H                       name of adb server host [default=localhost]
 -P                       port of adb server [default=5037]
 -L SOCKET                listen on given socket for adb server [default=tcp:localhost:5037]
 --one-device SERIAL|USB  only allowed with 'start-server' or 'server nodaemon', server will only connect to one USB device, specified by a serial number or USB device address.
 --exit-on-write-error    exit if stdout is closed
general commands:
 devices [-l]             list connected devices (-l for long output)help                     show this help message
 version                  show version num
networking:
 connect HOST[:PORT]      connect to a device via TCP/IP [default port=5555]
 disconnect [HOST[:PORT]]
     disconnect from given TCP/IP device [default port=5555], or all
 pair HOST[:PORT] [PAIRING CODE]
     pair with a device for secure TCP/IP communication
 forward --list           list all forward socket connections
 forward [--no-rebind] LOCAL REMOTE
     forward socket connection using:
       tcp:<port> (<localmay be "tcp:0" to pick any open port)
       localabstract:<unix domain socket name>
       localreserved:<unix domain socket name>
       localfilesystem:<unix domain socket name>
       dev:<character device name>
       jdwp:<process pid> (remote only)
       vsock:<CID>:<port> (remote only)
       acceptfd:<fd> (listen only)
 forward --remove LOCAL   remove specific forward socket connection
 forward --remove-all     remove all forward socket connections
 reverse --list           list all reverse socket connections from device
 reverse [--no-rebind] REMOTE LOCAL
     reverse socket connection using:
       tcp:<port> (<remote> may be "tcp:0" to pick any open port)
       localabstract:<unix domain socket name>
       localreserved:<unix domain socket name>
       localfilesystem:<unix domain socket name>
 reverse --remove REMOTE  remove specific reverse socket connection
 reverse --remove-all     remove all reverse socket connections from device
 mdns check               check if mdns discovery is available
 mdns services            list all discovered services
file transfer:
 push [--sync] [-z ALGORITHM] [-Z] LOCAL... REMOTE
     copy local files/directories to device
     --sync: only push files that are newer on the host than the device
     -n: dry run: push files to device without storing to the filesystem
     -z: enable compression with a specified algorithm (any/none/brotli/lz4/zstd)
     -Z: disable compression
 pull [-a] [-z ALGORITHM] [-Z] REMOTE... LOCAL
     copy files/dirs from device
     -a: preserve file timestamp and mode
     -z: enable compression with a specified algorithm (any/none/brotli/lz4/zstd)
     -Z: disable compressionsync [-l] [-z ALGORITHM] [-Z] [all|data|odm|oem|product|system|system_ext|vendor]sync a local build from $ANDROID_PRODUCT_OUT to the device (default all)
     -n: dry run: push files to device without storing to the filesystem
     -l: list files that would be copied, but don't copy them
     -z: enable compression with a specified algorithm (any/none/brotli/lz4/zstd)
     -Z: disable compression
shell:
 shell [-e ESCAPE] [-n] [-Tt] [-x] [COMMAND...]
     run remote shell command (interactive shell if no command given)
     -e: choose escape character, or "none"; default '~'
     -n: don't read from stdin
     -T: disable pty allocation
     -t: allocate a pty if on a tty (-tt: force pty allocation)
     -x: disable remote exit codes and stdout/stderr separation
 emu COMMAND              run emulator console command
app installation (see also `adb shell cmd package help`):
 install [-lrtsdg] [--instant] PACKAGE
     push a single package to the device and install it
 install-multiple [-lrtsdpg] [--instant] PACKAGE...
     push multiple APKs to the device for a single package and install them
 install-multi-package [-lrtsdpg] [--instant] PACKAGE...
     push one or more packages to the device and install them atomically
     -r: replace existing application
     -t: allow test packages
     -d: allow version code downgrade (debuggable packages only)
     -p: partial application install (install-multiple only)
     -g: grant all runtime permissions
     --abi ABI: override platform's default ABI
     --instant: cause the app to be installed as an ephemeral install app
     --no-streaming: always push APK to device and invoke Package Manager as separate steps
     --streaming: force streaming APK directly into Package Manager
     --fastdeploy: use fast deploy
     --no-fastdeploy: prevent use of fast deploy
     --force-agent: force update of deployment agent when using fast deploy
     --date-check-agent: update deployment agent when local version is newer and using fast deploy
     --version-check-agent: update deployment agent when local version has different version code and using fast deploy
     (See also
adb shell pm help
 for more options.)
 uninstall [-k] PACKAGE
     remove this app package from the device
     '-k': keep the data and cache directories
debugging:
 bugreport [PATH]
     write bugreport to given PATH [default=bugreport.zip];
     if PATH is a directory, the bug report is saved in that directory.
     devices that don't support zipped bug reports output to stdout.
 jdwp                     list pids of processes hosting a JDWP transport
 logcat                   show device log (logcat --help for more)
security:
 disable-verity           disable dm-verity checking on userdebug builds
 enable-verity            re-enable dm-verity checking on userdebug builds
 keygen FILE
     generate adb public/private key; private key stored in FILE,
scripting:
 wait-for[-TRANSPORT]-STATE...wait for device to be in a given state
     STATE: device, recovery, rescue, sideload, bootloader, or disconnect
     TRANSPORT: usb, local, or any [default=any]
 get-state                print offline | bootloader | device
 get-serialno             print <serial-number>
 get-devpath              print <device-path>
 remount [-R]
      remount partitions read-write. if a reboot is required, -R will
      will automatically reboot the device.
 reboot [bootloader|recovery|sideload|sideload-auto-reboot]
     reboot the device; defaults to booting system image but
     supports bootloader and recovery too. sideload reboots
     into recovery and automatically starts sideload mode,
     sideload-auto-reboot is the same but reboots after sideloading.
 sideload OTAPACKAGE      sideload the given full OTA package
 root                     restart adbd with root permissions
 unroot                   restart adbd without root permissions
 usb                      restart adbd listening on USB
 tcpip PORT               restart adbd listening on TCP on PORT
internal debugging:
 start-server             ensure that there is a server running
 kill-server              kill the server if it is running
 reconnect                kick connection from host side to force reconnect
 reconnect device         kick connection from device side to force reconnect
 reconnect offline        reset offline/unauthorized devices to force reconnect
usb:
 attach                   attach a detached USB device
 detach                   detach from a USB device to allow use by other processes
environment variables:$ADB_TRACE
     comma-separated list of debug info to log:
     all,adb,sockets,packets,rwx,usb,sync,sysdeps,transport,jdwp$ADB_VENDOR_KEYS         colon-separated list of keys (files or directories)$ANDROID_SERIAL          serial number to connect to (see -s)$ANDROID_LOG_TAGS        tags to be used by logcat (see logcat --help)$ADB_LOCAL_TRANSPORT_MAX_PORT max emulator scan port (default 5585, 16 emus)$ADB_MDNS_AUTO_CONNECT   comma-separated list of mdns services to allow auto-connect (default adb-tls-connect)
Online documentation: https://android.googlesource.com/platform/packages/modules/adb/+/refs/heads/master/docs/user/adb.1.md
```

</details>

### 列出设备 {#list-devices}

```
adb devices
```

一般在同时连接多块板子时才用到。wiki 中连接了两块板子：

```
C:\Users\win>adb devices
List of devices attached
4d70015485fe537b        device
4d70015485fe537b        device
```

以下内容都假定只连了一块板子。

### 打开 shell {#open-a-shell}

```
adb shell
```

打开板子上的 shell，输入的命令在板子上执行：常用 Linux 命令、设备特有命令和系统自带的工具。

```
adb shell
su
ls
pwd
dmesg
logcat
```

依次为：进入板子，获取 root 权限，列出文件，查看当前路径，查看内核日志，查看 Android 系统日志。后两个日志对调试最重要。

退出：

```
exit
```

### 安装应用 {#install-an-app}

```
adb install
```

后面跟电脑上 APK 的路径：

```
C:\Users\win>adb install C:\Users\win\Downloads\chrome.apk
Performing Streamed Install
Success
```

Android 中出现 Chrome 图标。也可以用命令确认：列出所有包并过滤 `chrome`（去掉 `| grep chrome` 即列出全部）：

```
C:\Users\win>adb shell pm list packages | grep chrome
package:com.android.chrome
```

### 卸载应用 {#uninstall-an-app}

```
adb uninstall
```

先列出所有包，找到要卸载的应用：

```
C:\Users\win>adb shell pm list packages
package:com.android.cts.priv.ctsshim
package:com.android.keychain
package:com.android.chrome
```

按包名卸载：

```

C:\Users\win>adb uninstall com.android.chrome
Success
```

### 复制文件到板子 {#copy-a-file-to-the-board}

```
adb push
```

Android 默认以只读方式挂载系统分区以保护系统。向这些分区推送文件前，需要 remount 为可写。remount 需要 root 权限，所以先执行 `adb root`：

```

C:\Users\win>adb root
restarting adbd as root
C:\Users\win>adb remount
Using overlayfs for /system
Using overlayfs for /vendor
Using overlayfs for /odm
Using overlayfs for /product
Using overlayfs for /system_ext
Now reboot your device for settings to take effect
remount succeeded
```

`adb push 电脑上的文件 板子上的目录`：

```
C:\Users\win>adb push C:\Users\win\Downloads\chrome.apk /data
C:\Users\win\Downloads\chrome.apk: 1 file pushed, 0 skipped. 48.3 MB/s (236058891 bytesin4.661s)
C:\Users\win>adb shell
rk3566_tspi:/# ls /data/c
cache/      chrome.apk
```

文件已在 `/data` 中。

### 复制文件到电脑 {#copy-a-file-to-the-pc}

```
adb pull
```

`adb pull 板子上的文件 电脑上的目录`。先在板子上创建测试文件，退出 shell，再拉取：

```
rk3566_tspi:/data# echo "tispi" > pulldemo.txt
rk3566_tspi:/data# exit
C:\Users\win>adb pull /data/pulldemo.txt C:\Users\win\Downloads
/data/pulldemo.txt: 1 file pulled, 0 skipped. 0.0 MB/s (6 bytesin0.002s)
```

显示传输速率等信息即表示成功，文件在 `C:\Users\win\Downloads` 中。

### 查看日志 {#read-logs}

调试分析问题大多从日志入手。交流问题时建议附上 `logcat` 和 `dmesg` 日志。

Android 日志：

```
adb logcat
```

内核（Linux）日志。wiki 写的是 `adb dmesg`；上面的 `adb help` 中没有这个命令，请按[打开 shell](#open-a-shell) 中的方法在 `adb shell` 里运行 `dmesg`：

```
adb dmesg
```

### 进入升级模式 {#enter-update-mode}

重启进入 Loader 烧写模式：

```
adb reboot loader
```
