---
title: Build host setup
sidebar_label: Build host setup
description: Set up an Ubuntu 22.04 virtual machine in VMware and share its files with Windows over Samba, for building the TaishanPi 3M vendor SDK.
---

# Build host setup

**Applies to:** LCKFB vendor SDK (Android 14, Debian 12, Ubuntu 24, Buildroot). Not applicable to Armbian (Armbian has its own build system). Source: [LCKFB wiki: Set up Ubuntu 22 in VMware](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/host-setup/vmware-ubuntu22.html), [LCKFB wiki: Samba setup](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/host-setup/samba-setup.html)

Building the Android, Debian and Buildroot images for the JLCLab TaishanPi 3M needs a stable Linux host. All SDK pages in this section assume the Ubuntu 22.04 virtual machine described here. Running Ubuntu in VMware on Windows instead of on bare metal:

- leaves the existing Windows setup untouched,
- makes backups and restores of the whole machine possible, so a broken setup can be rolled back,
- lets separate projects use separate virtual machines.

## Ubuntu 22.04 in VMware {#ubuntu-2204-in-vmware}

### Get VMware Workstation {#get-vmware-workstation}

Either:

1. Download the latest VMware Workstation Pro installer from the [VMware website](https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion). This needs a registered account.
2. Or download the installer from the LCKFB cloud drive (see [Downloads](../downloads.md)), in the development tools folder under `VMwareWorkstation/`. LCKFB recommends the `25H2 for Windows` version; the `README.md` in that folder lists the differences between versions.

Run the installer. When it finishes, the VMware Workstation icon is on the desktop.

### Get the Ubuntu 22.04 image {#get-the-ubuntu-2204-image}

Either:

1. Open the [Ubuntu release page](https://releases.ubuntu.com/jammy/) and download `64-bit PC (AMD64) desktop image`.
2. Or download it from the LCKFB cloud drive (see [Downloads](../downloads.md)), in the `开发工具/Ubuntu22-ISO/` (development tools) folder.

### Create the virtual machine {#create-the-virtual-machine}

Open VMware Workstation Pro and create a new virtual machine (or use **File** > **New Virtual Machine...**), then follow the wizard with the Ubuntu 22.04 image.

### First boot {#first-boot}

Start the virtual machine with the green play button. If the host has other peripherals attached, VMware may show a dialog about them; click **OK**. Finish the Ubuntu installer; the system then starts to the desktop.

### Change the virtual hardware {#change-the-virtual-hardware}

In the VMware Workstation Pro main window, select the virtual machine on the left and open **Edit virtual machine settings** to change memory size, number of CPU cores, network adapter and so on. The SDK pages list the minimum host for each system, for example [Android 14](./android14-sdk.md#build-the-image).

## Share files with Samba {#share-files-with-samba}

While the SDK is built in the virtual machine, files often have to move between Windows and Ubuntu. Samba makes a directory of the Ubuntu virtual machine appear in Windows Explorer as a network drive. Typical uses:

- **Flashing images:** the `.img` files built in the virtual machine can be opened directly by the flashing tool on Windows, without copying them first.
- **Downloading SDK archives:** download the large SDK archives from the cloud drive straight into the mapped drive, which puts them in the virtual machine.
- **Editing sources:** open the sources in the virtual machine with an editor on Windows (VS Code, Notepad++ and so on) and build in the virtual machine right after saving. For editing, LCKFB recommends `SSH + VSCode`.
- **Backups:** build output and logs can be copied off from Windows at any time without SSH.

Compared with the shared folders built into VMware, Samba is more compatible and more reliable.

### Install Samba {#install-samba}

Start the virtual machine and update the package list:

```bash
sudo apt update
```

Install Samba:

```bash
sudo apt install samba smbclient -y
```

Check that it is installed; the command prints the Samba version:

```bash
samba --version
```

Create a share directory in the home directory:

```bash
mkdir -p ~/share
chmod -R 0777 ~/share
```

### Configure Samba {#configure-samba}

Append the share definition to the end of `/etc/samba/smb.conf` with `tee`:

```bash
echo "
[ubuntu22-share-folder]
	comment = share folder
	browseable = yes
	path = /home/lckfb/share
	valid users = lckfb, lckfb
	write list = lckfb, lckfb
	inherit owner = yes
	browsable = yes
	admin users = lckfb, lckfb
	public = yes
	writable = yes
	create mask = 0755
	read only = No
	directory mode = 0755

" | sudo tee -a /etc/samba/smb.conf
```

:::tip Parameters

- `ubuntu22-share-folder`: the share name, free to choose.
- `path`: the share directory; must match the directory created above.
- `valid users`: users allowed to access the share; must match the user logged in.
- `write list`: users allowed to write; must match the user logged in.
- `admin users`: admin users; must match the user logged in.
- `create mask`: permission mask for new files, usually `0755`.
- `directory mode`: permission mask for new directories, usually `0755`.
- `writable`: `yes` allows writing.
- `read only`: `No` allows reading and writing.
- `browsable`: `yes` allows browsing.
- `public`: `yes` allows public access.
- `comment`: a description of the share, free to choose.

:::

To check that the configuration was written, run `cat /etc/samba/smb.conf`.

### Set the Samba password {#set-the-samba-password}

Set a Samba password for the current user:

```bash
sudo smbpasswd -a lckfb
```

Enter the password twice (it can be the same as the login password). The command prints `Added user` when it is done. In Windows, the user name for the mapped drive is `lckfb` and the password is the one set above.

Restart Samba to apply the configuration:

```bash
sudo systemctl restart smbd
```

### Map the network drive in Windows {#map-the-network-drive-in-windows}

1. Open **This PC** in Windows, right-click **Network** and choose **Map network drive**.
2. Pick a drive letter and enter `\\<virtual machine IP>\<Samba share name>` as the folder. The share name is the one configured in `/etc/samba/smb.conf` (`[ubuntu22-share-folder]` above); the IP address of the virtual machine is shown by `ip addr`.
3. Enter the Samba user name and password when asked.

The mapped drive then opens in Explorer.

### Test {#test}

Create a test file with some content on the mapped drive in Windows. In the Ubuntu virtual machine, open the share directory and check that the file is there.

### Notes and common problems {#notes-and-common-problems}

- **Firewall:** the firewall of the Ubuntu virtual machine must allow the Samba ports (such as 137-139 and 445), or Windows cannot connect.
- **Permissions:** the permissions of the share directory must give the Windows user read and write access.
- **Network:** bridged networking is recommended for the virtual machine, so that it and the host are on the same LAN.
- **Service state:** if the share cannot be reached, check that Samba is running with `sudo systemctl status smbd`.
- **User name and password:** use the user name and password added to Samba.

#### lock-frontend error from apt install {#lock-frontend-error-from-apt-install}

`Could not get lock /var/lib/dpkg/lock-frontend` while installing Samba means another package manager process is running. Usually it is enough to wait a while and try again. If it cannot wait, kill the process that holds the lock (the wiki's example uses process ID 2277):

```bash
sudo kill -9 2277
```
