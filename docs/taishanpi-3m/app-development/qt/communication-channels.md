---
title: Communication channels for Qt development
sidebar_label: Communication channels
description: Set up SSH, SCP and NFS between the Ubuntu development VM and the JLCLab TaishanPi 3M for fast Qt development iterations.
---

# Communication channels for Qt development

**Applies to:** LCKFB vendor images (Buildroot). Not tested on Armbian. Source: [LCKFB wiki: Communication channels](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/buildroot/communication-channels.html)

This page covers the connections used while iterating on a Qt application
for the JLCLab TaishanPi 3M. It is not a general guide to connecting the
board.

## Development setup

```text
Windows 11 (host)
  |
  +--- USB OTG (Type-C) -------------------- TaishanPi 3M board
  |         ^ serial debug, ADB (used from Windows)
  |
  +--- VMware bridged network ---- Ubuntu 22.04 (virtual machine, development environment)
                                    |
                                    +--- Ethernet (bridged, same subnet) -- TaishanPi 3M board
                                              ^ SSH, SCP, NFS (used from the Ubuntu VM)
```

Serial and ADB are used from Windows; see [Debug serial](../../getting-started/interfaces/debug-serial.md)
and [ADB](../../getting-started/interfaces/adb.md).

SSH, SCP, NFS and cross compilation all run in the Ubuntu virtual machine;
they are the subject of this page.

## Prerequisites

1. The board runs the Buildroot system and is connected to the router by an
   Ethernet cable.
2. The board's IP address is known: on the serial console, run
   `ip addr show eth0` and read the `inet` field.

:::note
This page does not depend on the SDK build. It can be done while the full
build runs.
:::

Ethernet setup: [Ethernet](../../getting-started/interfaces/ethernet.md).

:::note
The examples below use `192.168.1.100` for the board and `192.168.1.200` for
the Ubuntu virtual machine. Replace them with your own addresses.
:::

## Set a root password (required)

Buildroot's root account has an empty password by default, and most SSH
clients (MobaXterm included) refuse to connect with an empty password. **On
the board's serial console**, run:

```bash
passwd
```

SSH and SCP work only after a password is set.

## SSH connection

Run the following in the **Ubuntu virtual machine**.

```bash
# Connect to the board as a test; if the login works after entering the password, the SSH channel is set up.
ssh root@192.168.1.100
```

### Key-based login (recommended)

```bash
# Generate a key pair (skip if you already have one)
ssh-keygen -t ed25519 -C "dev"

# Copy the public key to the board
ssh-copy-id root@192.168.1.100
```

If `ssh-copy-id` is not available, add the key by hand:

```bash
cat ~/.ssh/id_ed25519.pub | ssh root@192.168.1.100 \
  "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"
```

## SCP file transfer

SCP suits occasional transfers. Run in the **Ubuntu virtual machine**:

```bash
# Push a build output to the board
scp ./tspi-sysmonitor root@192.168.1.100:/root/

# Pull a file from the board
scp root@192.168.1.100:/root/app.log ./
```

:::note
For frequent changes SCP is slow; NFS is recommended.
:::

## NFS share (preferred for development)

The board mounts a directory of the Ubuntu virtual machine. After a build,
nothing needs to be transferred: the board can run the newest executable
right away.

### NFS server on the Ubuntu virtual machine

```bash
# Install
sudo apt update && sudo apt install nfs-kernel-server -y

# Create the shared directory
sudo mkdir -p /srv/nfs/qt-dev
sudo chown -R $USER:$USER /srv/nfs/qt-dev
```

Edit `/etc/exports` and add the export rule:

```text
/srv/nfs/qt-dev *(rw,sync,no_subtree_check,no_root_squash)
```

:::note
`*` allows access from any network, which is convenient for development. In
production, restrict it to a subnet such as `192.168.1.0/24`.
`no_root_squash` keeps root privileges for root on the board, which the
development setup needs.
:::

Apply the configuration:

```bash
sudo exportfs -ra
sudo systemctl restart nfs-kernel-server
showmount -e localhost
# Expected output: /srv/nfs/qt-dev *
```

### Mount the share on the board

```bash
mkdir -p /mnt/nfs
mount -t nfs -o nolock,vers=3 192.168.1.200:/srv/nfs/qt-dev /mnt/nfs
```

Check: `df -h | grep nfs`

If the mount reports `mount: unknown filesystem t'`, the Buildroot image has
no NFS client. Enable `Target packages → Networking applications → nfs-utils`
in `./build.sh bconfig`, then rebuild and flash.

**Mount at boot (optional):**

```bash
echo "192.168.1.200:/srv/nfs/qt-dev /mnt/nfs nfs nolock,vers=3 0 0" >> /etc/fstab
```

:::note
Make sure the NFS service on the Ubuntu virtual machine is running when the
board boots; a failed automatic mount delays the boot.
:::

:::warning NFS mount hangs? Check the subnet
NFS needs the board to reach the Ubuntu virtual machine. If the board and
the virtual machine are on different subnets (common when the board gets its
connection through Windows network sharing), the board's NFS requests never
reach the virtual machine and the mount hangs.

To check, run `ping` with the Ubuntu VM's IP address on the board. If the ping
fails, the return route is broken. Fix: set the VMware network adapter to
bridged mode, bridged to the physical network card the board is connected to,
so both sides are on the same subnet.
:::

## Comparison

| Method | Speed | Typical use |
|---|---|---|
| SSH + SCP | High | Remote shell, occasional file transfer |
| NFS | High | Preferred for development, run right after the build |
| ADB | Medium | Fallback when the network is not available (from Windows) |
| Serial | Low | Boot debugging, finding the IP address (from Windows) |

## Next step

With the channels set up, get the source of the
[demo project tspi-sysmonitor](demo-project.md), then choose one way to build:

- **Graphical IDE:** [Qt-Creator integration](qt-creator-integration.md)
  (recommended for beginners)
- **Terminal or CI/CD:** [Command-line cross compilation](command-line-cross-compilation.md)

Both use the same toolchain, produce the same binaries and deploy the same
way.
