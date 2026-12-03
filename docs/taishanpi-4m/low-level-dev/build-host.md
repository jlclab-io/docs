---
title: Build host for the TaishanPi 4M SDKs
sidebar_label: Build host
description: Set up an Ubuntu 22.04 virtual machine and a Samba share for building the LCKFB SDKs of the JLCLab TaishanPi 4M.
---

# Build host

**Applies to:** LCKFB Android 14 and Linux SDKs, not Armbian · **Source:** [LCKFB wiki: VMware Ubuntu setup](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/host-setup/vmware-ubuntu22.html), [LCKFB wiki: Samba](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/host-setup/samba-setup.html)

LCKFB builds the Android, Debian and Buildroot images of the JLCLab
TaishanPi 4M on Ubuntu 22.04, run as a VMware virtual machine on Windows.
A virtual machine leaves the Windows setup alone, can be backed up and
restored, and can be kept per project. All SDK pages on this site assume
this host.

## Ubuntu 22.04 in VMware

1. Get VMware Workstation Pro, either from
   [vmware.com](https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion)
   (needs an account) or from the `VMwareWorkstation` folder in the
   development tools folder of the [download center](../downloads.md). LCKFB recommends the
   `25H2 for Windows` version; the `README.md` there explains the
   others.
2. Install it.
3. Get the Ubuntu 22.04 desktop image (`64-bit PC (AMD64) desktop image`)
   from [releases.ubuntu.com](https://releases.ubuntu.com/jammy/) or from
   the `Ubuntu22-ISO` folder of the same development tools folder.
4. In VMware, create a new virtual machine (**File** > **New Virtual
   Machine...**) from the image, start it and finish the Ubuntu install.

The hardware of the virtual machine (memory, CPU cores, network adapter)
can be changed later in **Edit virtual machine settings**. The image build
pages list the minimum the SDKs need.

## Samba share

A Samba share makes a folder of the virtual machine a network drive in
Windows. That lets RKDevTool on Windows read the built images directly, lets
you download the large SDK archives straight into the virtual machine, and
lets you edit sources with a Windows editor. LCKFB finds it more reliable
than the VMware shared folders.

Install Samba and create the shared folder:

```bash
sudo apt update
sudo apt install samba smbclient -y
samba --version
mkdir -p ~/share
chmod -R 0777 ~/share
```

Append a share to `/etc/samba/smb.conf`. The example uses the user
`lckfb`; replace it with your user name and path:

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

`[ubuntu22-share-folder]` is the share name. `path` must be the folder
created above. `valid users`, `write list` and `admin users` must be
the user you log in as.

Set a Samba password for the user and restart the service:

```bash
sudo smbpasswd -a lckfb
sudo systemctl restart smbd
```

In Windows, right-click **Network** in **This PC**, choose **Map network
drive**, and enter `\\<VM IP address>\ubuntu22-share-folder`. Get the
address with `ip addr` in the virtual machine. Log in with the Samba user
and password.

### If it does not work

- The firewall of the virtual machine must allow the Samba ports (137 to
  139, 445).
- The shared folder needs the right permissions.
- Use bridged networking, so that Windows and the virtual machine are on
  the same LAN.
- Check the service with `sudo systemctl status smbd`.
- `Could not get lock /var/lib/dpkg/lock-frontend` during `apt install`
  means another package manager is running. Wait for it to finish.
