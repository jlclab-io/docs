---
title: Common Linux and Git commands
sidebar_label: Linux commands
description: The basic shell, vim, Git and patch commands used in the TaishanPi 1M Linux phone project.
---

# Common Linux and Git commands

Applies to: a Linux PC (build host) and the LCKFB vendor images. From the LCKFB wiki: [第三部分：Linux常用命令](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/linux-common-commands.html).

Part 3 of the [Linux phone project](./index.md) for the JLCLab TaishanPi 1M. Video lesson (Bilibili, Chinese): [立创·泰山派RK3566 Linux开发板训练营第二课](https://www.bilibili.com/video/BV1bx421f7HW/).

The wiki's advice: learn a few basic commands, look up the rest when needed, practise instead of memorising, use `--help`, and search. References:

- Linux: [Linux 常用命令学习 (runoob.com)](https://www.runoob.com/w3cnote/linux-common-command-2.html), [Linux命令大全 (linuxcool.com)](https://www.linuxcool.com/)
- Git: [Git教程 (yiibai.com)](https://www.yiibai.com/git), [Learn Git Branching](https://learngitbranching.js.org/?locale=zh_CN)

## Linux commands

Every command takes options; only the simplest and most common forms are shown. In the syntax lines, `[选项/可为空]` means "options, may be empty".

### ls: list files and directories

```
ls [选项/可为空] [文件/目录/可为空]
```

- List the current directory:
  ```
  ls
  ```
- List a given directory:
  ```
  ls /a/b/directory
  ```
- Long format with permissions, owner and size:
  ```
  ls -l
  ```
- Show all files, including hidden ones:
  ```
  ls -a
  ```
- Human-readable sizes, combining options:
  ```
  ls -lh组合选项，
  ```

### mkdir: create directories

```
mkdir [选项/可为空] 目录名
```

- Create one directory:
  ```
  mkdir 目录
  ```
- Create a path, including missing parents:
  ```
  mkdir -p /路径/目录
  ```

### cd: change the working directory

```
cd [目录路径]
```

- Go to a directory:
  ```
  cd /目录
  ```
- Go to the user's home directory (usually `/home/username`):
  ```
  cd
  ```
- Up one level:
  ```
  cd ..
  ```
- Up two levels:
  ```
  cd ../..
  ```
- Into a subdirectory:
  ```
  cd directory
  ```
- Back to the previous directory:
  ```
  cd -
  ```

### Other basic commands

The wiki shows these only as animations:

- `pwd`: print the path of the current working directory.
- `touch`: create an empty file.
- `cat`: show the contents of files; can also concatenate files.
- `cp`: copy files or directories.

### rm: delete files or directories

```
rm [选项/可为空] [文件或目录...]
```

- Delete a file:
  ```
  rm file.txt
  ```
- Delete a directory:
  ```
  rm -r directory
  ```
- Force-delete everything in the current directory. This cannot be undone:
  ```
  rm -rf *
  ```

### mv: move or rename files and directories

```
mv [选项/可为空] 源文件或目录 目标文件或目录
```

- Move a file:
  ```
  mv file.txt /a/b/destination/
  ```
- Rename a file:
  ```
  mv oldname.txt newname.txt
  ```
- Move several files:
  ```
  mv file1.txt file2.txt /a/b/destination/
  ```
- Move a directory:
  ```
  mv directory/ /a/b/destination/
  ```

### grep: search text in files

```
grep [选项/可为空] 模式 文件名
```

Search recursively in the current directory and its subdirectories, printing line numbers (`要查找的字符` is the text to find):

```
grep -r -n "要查找的字符" ./
```

### find: find files

```
find [路径] [选项] [操作]
```

There are many options (`-name`, `-type`, `-size` and others). The most used is search by name:

```
find . -name "tspi-rk3566-dsi-v10.dtsi"
```

- `.`: start from the current directory.
- `-name "tspi-rk3566-dsi-v10.dtsi"`: match files with this name.

### tar: archive and compress

Other tools such as zip and unzip work on the same principle.

```
tar [选项] [压缩文件名] [文件或目录...]
```

Common options:

- `-c`: create an archive
- `-x`: extract an archive
- `-z`: compress with gzip
- `-j`: compress with bzip2
- `-J`: compress with xz
- `-f`: archive file name
- `-v`: verbose output

gzip (`-z`) is fastest with the lowest ratio, bzip2 (`-j`) is slower with a better ratio, xz (`-J`) is slowest with the best ratio.

By file extension:

- `.tar.gz` or `.tgz`:
  ```
  压缩：tar -czf package.tar.gz file1.txt file2.txt directory
  解压缩：tar -xzf package.tar.gz
  ```
- `.tar.bz2` or `.tbz2`:
  ```
  压缩：tar -cjf package.tar.bz2 file1.txt file2.txt directory
  解压缩：tar -xjf package.tar.bz2
  ```
- `.tar.xz`:
  ```
  压缩：tar -cJf package.tar.xz file1.txt file2.txt directory
  解压缩：tar -xJf package.tar.xz
  ```

(压缩 = compress, 解压缩 = extract.) The option `-C` (capital C) sets the directory tar works in.

### vim: text editor

Only the basics needed to edit simple files, for example `sudo vim /etc/apt/sources.list`.

Install:

```
sudo apt-get install vim
```

Open or create a file:

```
vim filename.txt
如果是root权限文件需要在前面加sudo
sudo filenam.txt
```

For files owned by root, put `sudo` in front (the wiki's second line omits `vim`; the command is `sudo vim <file>`).

Modes:

- Normal mode: active at start; shortcuts work here.
- Insert mode: edit text. Press `i` to enter, Esc to leave. Ctrl+Insert or Shift+Insert pastes.
- Command mode: save or change settings. Press `:` (Shift+;) to enter.

Normal mode keys:

| Key | Action |
|---|---|
| `dd` | delete line |
| `yy` | copy line |
| `p` | paste after the cursor |
| `u` | undo |
| Ctrl+r | redo |

Command mode commands:

| Command | Action |
|---|---|
| `set nu` | show line numbers |
| `w` | save |
| `q` | quit |
| `wq` | save and quit |
| `q!` | quit without saving |

### Shell shortcuts

- Tab: complete commands and paths. Use it instead of typing paths to avoid typos.
- Ctrl+C: stop the running command.
- Up and Down arrows: previous and next command in the history.

## Git commands

Git keeps the history of every change, so a working version can always be recovered without manual copies of the code. It also supports parallel work by several people, branches for testing and features, and syncing with remote repositories.

### Step 1: install Git

```
sudo apt update
sudo apt install git
```

### Step 2: configure Git

Set user name and e-mail (any values work if you never push to a remote):

```
git config --global user.name "你的用户名"
```

```
git config --global user.email "你的电子邮件地址"
```

### Step 3: create or clone a repository

In the directory where the repository should be, create a new local repository:

```
git init
```

or clone an existing remote repository:

```
git clone 远程仓库的 URL
```

### Step 4: everyday commands

Show the repository status: `git status`.

Stage a file:

```
git add 文件名
```

Commit:

```
git commit -m "提交信息"
```

Show history:

```
git log
```

Create a branch:

```
git branch 分支名
```

Switch to a branch:

```
git checkout 分支名
```

### Step 5: push and pull

Push:

```
git push 远程仓库名 分支名
```

Pull:

```
git pull 远程仓库名 分支名
```

### Step 6: undo changes

Discard changes to a file:

```
git checkout 文件名
```

## Patches

Linux and Android SDKs are too large to share as whole copies. In this project, code for specific features is shared as patches.

### Create a patch

Create a local repository:

```
git init
```

Stage the files:

```
git add 文件名
```

Commit:

```
git commit -m "提交信息"
```

After making your changes, write the difference to a patch:

```
git diff > my_patch_name.patch
```

### Apply a patch

```
patch < my_patch_name.patch
```
