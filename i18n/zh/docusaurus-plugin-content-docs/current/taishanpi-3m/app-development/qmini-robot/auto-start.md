---
title: Qmini 程序自启动
sidebar_label: 程序自启动
description: 在 TaishanPi 3M 上通过启动脚本、日志轮转和两个 systemd 服务，开机自动启动 Qmini 控制程序。
---

# Qmini 程序自启动

**适用于：** LCKFB Debian 12 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：程序自启动](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/auto-start.html)

本页让 [Qmini 机器人](index.md)的控制程序及其依赖在 JLCLab TaishanPi 3M 上开机自动启动，不必每次上电后手动运行。

## 创建启动脚本 {#create-the-launch-script}

```bash
cd ~/RoboTamerSdk4Qmini/bin && vim boot.sh
```

:::warning
1. 脚本中的 `Wireless Controller` 是蓝牙手柄的设备名称。如果手柄名称不同，请改为实际的设备名称。
2. 每次运行脚本都会在 `/home/lckfb/robot-logs/` 目录下生成新的日志文件，文件名包含当前日期和时间，日志不会被覆盖。
3. 脚本会检查日志文件大小，超过设定大小时进行轮转，并保留一定数量的历史日志文件，避免占用过多磁盘空间。
:::

写入以下内容：

```bash
#!/bin/bash

# ============================================================
# Qmini 机器人启动脚本 - 带日志轮转管理
# ============================================================

set -e

# 配置参数
LOG_DIR="/home/lckfb/robot-logs"
MAX_LOG_SIZE_MB=50          # 单个日志文件最大大小 (MB)
MAX_LOG_FILES=50            # 保留的最大日志文件数
LOG_ROTATE_INTERVAL=3600    # 日志轮转检查间隔 (秒)

# 特别重要！特别重要！特别重要！
# 设置 XDG_RUNTIME_DIR 环境变量
# 否则会 DDS 通信异常
export XDG_RUNTIME_DIR=/run/user/$(id -u)

# 创建日志目录
mkdir -p "$LOG_DIR"

# 日志轮转函数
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

# 清理旧日志函数
cleanup_old_logs() {
    local file_count=$(find "$LOG_DIR" -name "*.log" -o -name "*.log.gz" 2>/dev/null | wc -l)

    if [ "$file_count" -gt "$MAX_LOG_FILES" ]; then
        local delete_count=$((file_count - MAX_LOG_FILES))
        find "$LOG_DIR" -name "*.log" -o -name "*.log.gz" 2>/dev/null | \
            sort | head -n "$delete_count" | xargs rm -f 2>/dev/null || true
        echo "[$(date '+%Y-%m-%d %H:%M:%S')] Cleaned up $delete_count old log files"
    fi
}

# 后台日志轮转守护进程
start_log_daemon() {
    local log_file="$1"
    local pid_file="$LOG_DIR/.log_daemon.pid"

    # 如果已有守护进程在运行，先停止
    if [ -f "$pid_file" ]; then
        local old_pid=$(cat "$pid_file")
        if kill -0 "$old_pid" 2>/dev/null; then
            kill "$old_pid" 2>/dev/null || true
        fi
        rm -f "$pid_file"
    fi

    # 启动新的守护进程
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

# 等待 PS4 手柄
echo "[$(date '+%Y-%m-%d %H:%M:%S')] Waiting for PS4 controller..."
while ! grep -ql "Wireless Controller" /sys/class/input/event*/device/name 2>/dev/null; do
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] Controller not found, retrying in 5s..."
    sleep 5
done
echo "[$(date '+%Y-%m-%d %H:%M:%S')] PS4 controller connected!"

# 生成日志文件名
LOG_TIME=$(date +%Y_%m_%d-%H)
LOG_FILE="$LOG_DIR/run_interface_$(date +%Y%m%d_%H%M%S).log"

cd /home/lckfb/RoboTamerSdk4Qmini/bin/

# 打印启动信息
echo "============================================================"
echo "Qmini Robot Control System"
echo "Start Time: $(date '+%Y-%m-%d %H:%M:%S')"
echo "Log File: $LOG_FILE"
echo "Max Log Size: ${MAX_LOG_SIZE_MB}MB"
echo "Max Log Files: $MAX_LOG_FILES"
echo "============================================================"

# 启动日志轮转守护进程
start_log_daemon "$LOG_FILE"

# 清理旧日志
cleanup_old_logs

# 运行主程序
exec stdbuf -oL -eL /home/lckfb/RoboTamerSdk4Qmini/bin/run_interface 2>&1 | tee "$LOG_FILE"
```

添加可执行权限：

```bash
chmod +x ~/RoboTamerSdk4Qmini/bin/boot.sh
```

## 创建 Qmini 系统服务 {#create-the-qmini-system-service}

```bash
sudo vim /etc/systemd/system/qmini.service
```

写入以下内容：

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

启动服务：

```bash
sudo systemctl daemon-reload
sudo systemctl enable qmini.service
sudo systemctl start qmini.service
```

检查服务运行是否正常：

```bash
sudo systemctl status qmini.service
```

## 创建独立 root 服务处理 lo 的 multicast {#create-a-separate-root-service-for-multicast-on-lo}

:::tip
修改 `lo` 接口的 `multicast` 选项需要 root 权限，所以用一个独立的系统服务处理，确保 Qmini 服务启动之前 `lo` 的 `multicast` 已经启用。
:::

```bash
sudo vim /etc/systemd/system/lo-multicast.service
```

写入以下内容：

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

启动服务：

```bash
sudo systemctl daemon-reload
sudo systemctl enable lo-multicast.service
sudo systemctl start lo-multicast.service
```

检查服务运行是否正常：

```bash
systemctl status lo-multicast.service
```

下一步：[站立姿态调整](stance-adjustment.md)。
