---
title: Qmini auto start
sidebar_label: Auto start
description: Start the Qmini control program at boot on the TaishanPi 3M with a launch script, log rotation and two systemd services.
---

# Qmini auto start

**Applies to:** LCKFB vendor image (Debian 12). Not tested on Armbian. Source: [LCKFB wiki: Auto start](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/auto-start.html)

This page makes the control program of the [Qmini robot](index.md) and its
dependencies start automatically on the JLCLab TaishanPi 3M, so that nothing
has to be started by hand after power-on.

## Create the launch script

```bash
cd ~/RoboTamerSdk4Qmini/bin && vim boot.sh
```

:::warning
1. `Wireless Controller` in the script is the device name of the Bluetooth
   gamepad. If your gamepad has a different name, change it to the real
   device name.
2. Every run of the script creates a new log file in
   `/home/lckfb/robot-logs/`. The file name contains the date and time, so
   logs are never overwritten.
3. The script checks the log file size and rotates it when it exceeds the
   set size. It keeps a limited number of old log files so that the logs do
   not fill the disk.
:::

Write this content:

```bash
#!/bin/bash

# ============================================================
# Qmini robot launch script with log rotation
# ============================================================

set -e

# Settings
LOG_DIR="/home/lckfb/robot-logs"
MAX_LOG_SIZE_MB=50          # Maximum size of one log file (MB)
MAX_LOG_FILES=50            # Maximum number of log files kept
LOG_ROTATE_INTERVAL=3600    # Log rotation check interval (seconds)

# Very important!
# Set the XDG_RUNTIME_DIR environment variable,
# otherwise DDS communication fails
export XDG_RUNTIME_DIR=/run/user/$(id -u)

# Create the log directory
mkdir -p "$LOG_DIR"

# Log rotation function
rotate_log_if_needed() {
    local log_file="$1"

    if [ ! -f "$log_file" ]; then
        return 0
    fi

    local size_mb=$(du -m "$log_file" 2>/dev/null | cut -f1)

    if [ "$size_mb" -ge "$MAX_LOG_SIZE_MB" ]; then
        local timestamp=$(date +%Y%m%d_%H%M%S)
        local rotated_file="${log_file%.log}_${timestamp}.log"
        mv "$log_file" "$rotated_file"
        gzip "$rotated_file" 2>/dev/null || true
        echo "[$(date '+%Y-%m-%d %H:%M:%S')] Log rotated: $rotated_file.gz"
    fi
}

# Old log cleanup function
cleanup_old_logs() {
    local file_count=$(find "$LOG_DIR" -name "*.log" -o -name "*.log.gz" 2>/dev/null | wc -l)

    if [ "$file_count" -gt "$MAX_LOG_FILES" ]; then
        local delete_count=$((file_count - MAX_LOG_FILES))
        find "$LOG_DIR" -name "*.log" -o -name "*.log.gz" 2>/dev/null | \
            sort | head -n "$delete_count" | xargs rm -f 2>/dev/null || true
        echo "[$(date '+%Y-%m-%d %H:%M:%S')] Cleaned up $delete_count old log files"
    fi
}

# Background log rotation daemon
start_log_daemon() {
    local log_file="$1"
    local pid_file="$LOG_DIR/.log_daemon.pid"

    # Stop the daemon if one is already running
    if [ -f "$pid_file" ]; then
        local old_pid=$(cat "$pid_file")
        if kill -0 "$old_pid" 2>/dev/null; then
            kill "$old_pid" 2>/dev/null || true
        fi
        rm -f "$pid_file"
    fi

    # Start a new daemon
    (
        while true; do
            sleep "$LOG_ROTATE_INTERVAL"
            rotate_log_if_needed "$log_file"
            cleanup_old_logs
        done
    ) &
    echo $! > "$pid_file"
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] Log daemon started (PID: $(cat $pid_file))"
}

# Wait for the PS4 gamepad
echo "[$(date '+%Y-%m-%d %H:%M:%S')] Waiting for PS4 controller..."
while ! grep -ql "Wireless Controller" /sys/class/input/event*/device/name 2>/dev/null; do
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] Controller not found, retrying in 5s..."
    sleep 5
done
echo "[$(date '+%Y-%m-%d %H:%M:%S')] PS4 controller connected!"

# Log file name
LOG_TIME=$(date +%Y_%m_%d-%H)
LOG_FILE="$LOG_DIR/run_interface_$(date +%Y%m%d_%H%M%S).log"

cd /home/lckfb/RoboTamerSdk4Qmini/bin/

# Print start information
echo "============================================================"
echo "Qmini Robot Control System"
echo "Start Time: $(date '+%Y-%m-%d %H:%M:%S')"
echo "Log File: $LOG_FILE"
echo "Max Log Size: ${MAX_LOG_SIZE_MB}MB"
echo "Max Log Files: $MAX_LOG_FILES"
echo "============================================================"

# Start the log rotation daemon
start_log_daemon "$LOG_FILE"

# Clean up old logs
cleanup_old_logs

# Run the main program
exec stdbuf -oL -eL /home/lckfb/RoboTamerSdk4Qmini/bin/run_interface 2>&1 | tee "$LOG_FILE"
```

Make it executable:

```bash
chmod +x ~/RoboTamerSdk4Qmini/bin/boot.sh
```

## Create the Qmini system service

```bash
sudo vim /etc/systemd/system/qmini.service
```

Write this content:

```ini
[Unit]
Description=Qmini Interface Service
After=bluetooth.target
Before=shutdown.target

[Service]
ExecStart=/home/lckfb/RoboTamerSdk4Qmini/bin/boot.sh
ExecStop=/bin/true
Restart=on-failure
User=lckfb
WorkingDirectory=/home/lckfb/RoboTamerSdk4Qmini/bin

[Install]
WantedBy=multi-user.target
```

Start the service:

```bash
sudo systemctl daemon-reload
sudo systemctl enable qmini.service
sudo systemctl start qmini.service
```

Check that the service runs:

```bash
sudo systemctl status qmini.service
```

## Create a separate root service for multicast on lo

:::tip
Changing the `multicast` option of the `lo` interface needs root
privileges, so a separate system service does it. It makes sure `multicast`
is enabled on `lo` before the Qmini service starts.
:::

```bash
sudo vim /etc/systemd/system/lo-multicast.service
```

Write this content:

```ini
[Unit]
Description=Enable multicast on loopback
After=network.target
Before=qmini.service

[Service]
Type=oneshot
ExecStart=/sbin/ip link set lo multicast on
RemainAfterExit=yes

[Install]
WantedBy=multi-user.target
```

Start the service:

```bash
sudo systemctl daemon-reload
sudo systemctl enable lo-multicast.service
sudo systemctl start lo-multicast.service
```

Check that the service runs:

```bash
systemctl status lo-multicast.service
```

Next: [Stance adjustment](stance-adjustment.md).
