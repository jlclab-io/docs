---
title: ADB
sidebar_label: ADB
description: Install ADB on a Windows PC and use it to work with the TaishanPi 1M running an LCKFB vendor image.
---

# ADB {#adb}

Applies to: the LCKFB vendor Android image, with a Windows 10 PC. ADB also works on the LCKFB Buildroot, Debian and Ubuntu images. From the LCKFB wiki: [ADB installation and usage guide](https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/adb-install-use.html).

ADB (Android Debug Bridge) is Google's command-line tool for talking to Android devices. It is part of the Android SDK and can:

- list connected devices, install and uninstall apps, copy files;
- start and stop apps, read logs, watch CPU and memory use;
- transfer files between PC and device;
- open a shell on the device;
- take screenshots and record the screen;
- forward ports between device and PC;
- reboot, power off, or enter recovery mode.

ADB was made for Android, but the LCKFB Buildroot, Debian and Ubuntu images for the JLCLab TaishanPi 1M also run it.

## What you need {#what-you-need}

- A Windows 10 PC. The wiki was written on one; other systems were not tested by LCKFB.
- The TaishanPi 1M with the Android image written to it.
- The ADB package.

## Install on Windows {#install-on-windows}

1. Download the package from the LCKFB cloud drive ([Downloads](../downloads.md)): `第07章.【立创·泰山派】开发工具` -> `platform-tools_r33.0.3-windows.zip`. (The Downloads page lists the folder content as `platform-tools_r33.0.3-linux.zip`; use the Windows package on Windows.)
2. Unpack it, for example to `D:\`. Remember the path; it goes into the environment variable later.
3. In File Explorer, open the unpacked folder, type `cmd` in the address bar and press Enter. A command prompt opens in that folder.
4. Run `adb.exe help`. If it prints the version and help text, ADB works.

To run `adb` from any folder, add it to `Path`:

1. Right-click the Start button and choose System.
2. Choose Advanced system settings, then Environment Variables.
3. Under System variables, select `Path` and click Edit.
4. Click New and enter the folder that contains `adb.exe`.
5. Click OK to save. Open a new command prompt (an already open one does not see the change) and run `adb help`.

## Connect the board {#connect-the-board}

1. Connect the board's USB-C port to the PC. The cable must carry data, not only charge. If the PC port cannot supply enough power, add power through a PD trigger board.
2. USB debugging must be on in Android. It is on by default in the LCKFB images. To turn it on by hand: Settings -> About tablet -> tap Build number repeatedly to enable developer mode -> back to System -> Advanced -> turn on USB debugging.
3. Device Manager on the PC shows an `Android ADB Interface` device.

## Commands {#commands}

The best reference is the [ADB documentation](https://android.googlesource.com/platform/packages/modules/adb/+/refs/heads/master/docs/user/adb.1.md). Like most command-line tools, `adb help` lists all options:

<details>
<summary><code>adb help</code> output</summary>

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

### List devices {#list-devices}

```
adb devices
```

Mostly needed when several boards are connected at once. The wiki shows two boards:

```
C:\Users\win>adb devices
List of devices attached
4d70015485fe537b        device
4d70015485fe537b        device
```

The rest of this page assumes one board.

### Open a shell {#open-a-shell}

```
adb shell
```

This opens a shell on the board. Commands typed there run on the board: common Linux commands, device-specific commands and the tools that come with the system.

```
adb shell
su
ls
pwd
dmesg
logcat
```

In order: enter the board, become root, list files, show the current path, show the kernel log, show the Android system log. The two logs matter most for debugging.

Leave the shell:

```
exit
```

### Install an app {#install-an-app}

```
adb install
```

Pass the path of the APK on the PC:

```
C:\Users\win>adb install C:\Users\win\Downloads\chrome.apk
Performing Streamed Install
Success
```

The Chrome icon appears in Android. To check from the command line, list the packages and filter for `chrome` (leave out `| grep chrome` to see all):

```
C:\Users\win>adb shell pm list packages | grep chrome
package:com.android.chrome
```

### Uninstall an app {#uninstall-an-app}

```
adb uninstall
```

List the packages and find the one to remove:

```
C:\Users\win>adb shell pm list packages
package:com.android.cts.priv.ctsshim
package:com.android.keychain
package:com.android.chrome
```

Uninstall it by package name:

```

C:\Users\win>adb uninstall com.android.chrome
Success
```

### Copy a file to the board {#copy-a-file-to-the-board}

```
adb push
```

Android mounts its system partitions read-only by default to protect the system. Before pushing to them, remount them read-write. That needs root, so run `adb root` first:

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

`adb push <file on the PC> <folder on the board>`:

```
C:\Users\win>adb push C:\Users\win\Downloads\chrome.apk /data
C:\Users\win\Downloads\chrome.apk: 1 file pushed, 0 skipped. 48.3 MB/s (236058891 bytesin4.661s)
C:\Users\win>adb shell
rk3566_tspi:/# ls /data/c
cache/      chrome.apk
```

The file is in `/data`.

### Copy a file to the PC {#copy-a-file-to-the-pc}

```
adb pull
```

`adb pull <file on the board> <folder on the PC>`. Create a test file on the board, leave the shell, then pull it:

```
rk3566_tspi:/data# echo "tispi" > pulldemo.txt
rk3566_tspi:/data# exit
C:\Users\win>adb pull /data/pulldemo.txt C:\Users\win\Downloads
/data/pulldemo.txt: 1 file pulled, 0 skipped. 0.0 MB/s (6 bytesin0.002s)
```

The transfer line means it worked; the file is in `C:\Users\win\Downloads`.

### Read logs {#read-logs}

Most debugging starts with logs. When asking for help, attach the `logcat` and `dmesg` output.

Android log:

```
adb logcat
```

Kernel (Linux) log. The wiki gives `adb dmesg`; `adb help` above has no such command, so run `dmesg` inside `adb shell` as shown in [Open a shell](#open-a-shell):

```
adb dmesg
```

### Enter update mode {#enter-update-mode}

Reboot into Loader mode for flashing:

```
adb reboot loader
```
