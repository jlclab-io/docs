---
title: Linux 与 Git 常用命令
sidebar_label: Linux 常用命令
description: TaishanPi 1M Linux 小手机项目中用到的基本 shell、vim、Git 和补丁命令。
---

# Linux 与 Git 常用命令 {#common-linux-and-git-commands}

适用于：Linux 电脑（编译主机）及 LCKFB 官方镜像。来源：LCKFB wiki [第三部分：Linux常用命令](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/linux-common-commands.html)。

JLCLab TaishanPi 1M [Linux 小手机项目](./index.md)的第 3 部分。视频课程（Bilibili）：[立创·泰山派RK3566 Linux开发板训练营第二课](https://www.bilibili.com/video/BV1bx421f7HW/)。

wiki 的建议：掌握几个基础命令，其余用到再查；多上手操作，不必死记硬背；会用 `--help`，善用搜索。参考资料：

- Linux：[Linux 常用命令学习 (runoob.com)](https://www.runoob.com/w3cnote/linux-common-command-2.html)、[Linux命令大全 (linuxcool.com)](https://www.linuxcool.com/)
- Git：[Git教程 (yiibai.com)](https://www.yiibai.com/git)、[Learn Git Branching](https://learngitbranching.js.org/?locale=zh_CN)

## Linux 常用命令 {#linux-commands}

每个命令都可以带参数，这里只讲最简单、最常用的用法。

### ls：列出文件和目录 {#ls-list-files-and-directories}

```
ls [选项/可为空] [文件/目录/可为空]
```

- 列出当前目录：
  ```
  ls
  ```
- 列出指定目录：
  ```
  ls /a/b/directory
  ```
- 以长格式显示权限、所有者、大小等：
  ```
  ls -l
  ```
- 显示所有文件，包括隐藏文件：
  ```
  ls -a
  ```
- 以易读方式显示大小（组合选项）：
  ```
  ls -lh组合选项，
  ```

### mkdir：创建目录 {#mkdir-create-directories}

```
mkdir [选项/可为空] 目录名
```

- 创建单个目录：
  ```
  mkdir 目录
  ```
- 递归创建目录：
  ```
  mkdir -p /路径/目录
  ```

### cd：切换工作目录 {#cd-change-the-working-directory}

```
cd [目录路径]
```

- 进入指定目录：
  ```
  cd /目录
  ```
- 进入当前用户的主目录（通常是 `/home/username`）：
  ```
  cd
  ```
- 进入上一级目录：
  ```
  cd ..
  ```
- 进入上上级目录：
  ```
  cd ../..
  ```
- 进入子目录：
  ```
  cd directory
  ```
- 回到上次访问的目录：
  ```
  cd -
  ```

### 其他基础命令 {#other-basic-commands}

wiki 中这几个命令只有动图演示：

- `pwd`：显示当前工作目录的路径。
- `touch`：创建空文件。
- `cat`：查看文件内容，也可以连接多个文件并显示。
- `cp`：复制文件或目录。

### rm：删除文件或目录 {#rm-delete-files-or-directories}

```
rm [选项/可为空] [文件或目录...]
```

- 删除文件：
  ```
  rm file.txt
  ```
- 删除目录：
  ```
  rm -r directory
  ```
- 强制删除当前目录下所有内容，不可恢复，谨慎使用：
  ```
  rm -rf *
  ```

### mv：移动或重命名文件和目录 {#mv-move-or-rename-files-and-directories}

```
mv [选项/可为空] 源文件或目录 目标文件或目录
```

- 移动文件：
  ```
  mv file.txt /a/b/destination/
  ```
- 重命名文件：
  ```
  mv oldname.txt newname.txt
  ```
- 移动多个文件：
  ```
  mv file1.txt file2.txt /a/b/destination/
  ```
- 移动目录：
  ```
  mv directory/ /a/b/destination/
  ```

### grep：在文件中搜索文本 {#grep-search-text-in-files}

```
grep [选项/可为空] 模式 文件名
```

在当前目录及子目录中递归搜索，并显示行号：

```
grep -r -n "要查找的字符" ./
```

### find：查找文件 {#find-find-files}

```
find [路径] [选项] [操作]
```

选项很多（`-name`、`-type`、`-size` 等），最常用的是按文件名查找：

```
find . -name "tspi-rk3566-dsi-v10.dtsi"
```

- `.`：从当前目录开始查找。
- `-name "tspi-rk3566-dsi-v10.dtsi"`：查找该文件名的文件。

### tar：打包和压缩 {#tar-archive-and-compress}

zip、unzip 等其他工具原理相同。

```
tar [选项] [压缩文件名] [文件或目录...]
```

常用选项：

- `-c`：创建压缩文件
- `-x`：提取压缩文件
- `-z`：使用 gzip 压缩
- `-j`：使用 bzip2 压缩
- `-J`：使用 xz 压缩
- `-f`：指定归档文件名
- `-v`：显示详细处理信息

gzip（`-z`）最快但压缩比最低，bzip2（`-j`）较慢但压缩比较高，xz（`-J`）最慢，压缩比最高。

按后缀名对应的命令：

- `.tar.gz` 或 `.tgz`：
  ```
  压缩：tar -czf package.tar.gz file1.txt file2.txt directory
  解压缩：tar -xzf package.tar.gz
  ```
- `.tar.bz2` 或 `.tbz2`：
  ```
  压缩：tar -cjf package.tar.bz2 file1.txt file2.txt directory
  解压缩：tar -xjf package.tar.bz2
  ```
- `.tar.xz`：
  ```
  压缩：tar -cJf package.tar.xz file1.txt file2.txt directory
  解压缩：tar -xJf package.tar.xz
  ```

选项 `-C`（大写 C）指定 tar 执行时的工作目录。

### vim：文本编辑器 {#vim-text-editor}

这里只讲修改简单文件所需的基本用法，例如 `sudo vim /etc/apt/sources.list`。

安装：

```
sudo apt-get install vim
```

打开或创建文件：

```
vim filename.txt
如果是root权限文件需要在前面加sudo
sudo filenam.txt
```

root 权限的文件需要在前面加 `sudo`（wiki 第二行漏写了 `vim`，命令应为 `sudo vim <文件>`）。

模式：

- 正常模式：启动后进入，可使用快捷键。
- 插入模式：编辑内容。按 `i` 进入，按 Esc 退出。Ctrl+Insert 或 Shift+Insert 粘贴。
- 命令模式：保存或设置。按 `:`（Shift+;）进入。

正常模式按键：

| 按键 | 作用 |
|---|---|
| `dd` | 删除一行 |
| `yy` | 复制一行 |
| `p` | 粘贴到光标之后 |
| `u` | 撤销 |
| Ctrl+r | 重做 |

命令模式命令：

| 命令 | 作用 |
|---|---|
| `set nu` | 显示行号 |
| `w` | 保存 |
| `q` | 退出 |
| `wq` | 保存并退出 |
| `q!` | 强制退出 |

### 常用快捷键 {#shell-shortcuts}

- Tab：自动补全命令和路径，避免手打出错。
- Ctrl+C：强行终止。
- 方向上、下键：查看上一条、下一条命令。

## Git 常用命令 {#git-commands}

Git 记录每次修改的历史，随时可以找回能用的版本，不必手动复制代码。它还支持多人协作、用分支做测试和功能开发，以及与远程仓库同步。

### 步骤 1：安装 Git {#step-1-install-git}

```
sudo apt update
sudo apt install git
```

### 步骤 2：配置 Git {#step-2-configure-git}

设置用户名和电子邮件（不提交到远程的话可以随便填）：

```
git config --global user.name "你的用户名"
```

```
git config --global user.email "你的电子邮件地址"
```

### 步骤 3：创建或克隆仓库 {#step-3-create-or-clone-a-repository}

在要放仓库的目录中创建新的本地仓库：

```
git init
```

或克隆已有的远程仓库：

```
git clone 远程仓库的 URL
```

### 步骤 4：日常命令 {#step-4-everyday-commands}

查看仓库状态：`git status`。

添加文件到暂存区：

```
git add 文件名
```

提交：

```
git commit -m "提交信息"
```

查看提交历史：

```
git log
```

创建分支：

```
git branch 分支名
```

切换分支：

```
git checkout 分支名
```

### 步骤 5：推送和拉取 {#step-5-push-and-pull}

推送：

```
git push 远程仓库名 分支名
```

拉取：

```
git pull 远程仓库名 分支名
```

### 步骤 6：撤销更改 {#step-6-undo-changes}

撤销对文件的修改：

```
git checkout 文件名
```

## 补丁 {#patches}

Linux 和 Android SDK 太大，不适合整份拷贝分享。本项目中特定功能的代码都以补丁形式提供。

### 抽补丁 {#create-a-patch}

创建本地仓库：

```
git init
```

添加文件到暂存区：

```
git add 文件名
```

提交：

```
git commit -m "提交信息"
```

修改代码后，把差异写入补丁：

```
git diff > my_patch_name.patch
```

### 打补丁 {#apply-a-patch}

```
patch < my_patch_name.patch
```
