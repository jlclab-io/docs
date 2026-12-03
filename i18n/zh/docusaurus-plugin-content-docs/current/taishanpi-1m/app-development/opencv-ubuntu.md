---
title: 在 Ubuntu 上安装 OpenCV
sidebar_label: Ubuntu 安装 OpenCV
description: 在 TaishanPi 1M 的 Ubuntu 镜像上安装 Python OpenCV 和 libopencv，并编译 C++ 测试程序。
---

# 在 Ubuntu 上安装 OpenCV {#install-opencv-on-ubuntu}

**适用于：** LCKFB Ubuntu 镜像；未在 Armbian 上测试 · **来源：** [LCKFB wiki：Ubuntu安装OpenCV](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-ubuntu-install-opencv.html)

由 李先生 贡献到 LCKFB wiki。

:::note
全程需要 JLCLab TaishanPi 1M 连接网络。
:::

## 安装 Python OpenCV {#install-python-opencv}

更新软件包：

```
sudo apt update && sudo apt upgrade
```

安装 aptitude：

```
sudo apt-get install aptitude
```

安装 python3-opencv：

```
sudo aptitude install python3-opencv
```

验证：启动 Python，

```
python3
```

输入

```
import cv2
```

再打印版本号。出现版本号就说明安装成功。

```
print(cv2.__version__)
```

## 安装 libopencv {#install-libopencv}

更新软件包：

```
sudo apt update && sudo apt upgrade
```

安装：

```
sudo apt-get install *libopencv*
```

不行的话使用 `sudo apt-get install libopencv-*`。

### 示例：翻转图片 {#example-flip-an-image}

这个程序把一张 JPG 图片翻转。在 PC 上编写 `flip_image.cpp`：

```
#include <opencv2/opencv.hpp>
#include <iostream>

int main(int argc, char** argv)
{
    if(argc != 3)
        {
        std::cout << "Usage: " << argv[0] << " <input_image_path> <output_image_path>" << std::endl;
        return -1;
    }

    // 加载图像
    cv::Mat img = cv::imread(argv[1], cv::IMREAD_COLOR);
    if(img.empty())
        {
        std::cout << "没有找到图片或者打开失败！" << std::endl;
        return -1;
    }

    // 翻转图像
    cv::Mat flipped;
    cv::flip(img, flipped, 0); // 第三个参数为0表示垂直翻转，1表示水平翻转，-1表示同时进行水平和垂直翻转

    // 保存图像
    bool success = cv::imwrite(argv[2], flipped);
    if(!success)
        {
        std::cout << "写入图片时出错！" << std::endl;
    }
        else
        {
        std::cout << "写入和保存成功！！" << std::endl;
    }

    return 0;
}
```

把图片和 `flip_image.cpp` 拷到板上，wiki 中放在 `/home/lckfb`。

安装 g++：

```
sudo apt-get install g++
```

编译：

```
g++ flip_image.cpp -o flip_image `pkg-config --cflags --libs opencv4`
```

生成可执行文件 `flip_image`。运行：

```
sudo ./flip_image LCKFB.jpg LCKFB_flipped.jpg
```

程序读取 `LCKFB.jpg`，垂直翻转后保存为同目录下的 `LCKFB_flipped.jpg`。把 `LCKFB_flipped.jpg` 拷到 PC 上查看，图片已翻转就说明 libopencv 安装成功。

## 常见问题 {#troubleshooting}

如果一直提示网络问题，可以换清华源（[https://mirrors.tuna.tsinghua.edu.cn/help/ubuntu-ports/](https://mirrors.tuna.tsinghua.edu.cn/help/ubuntu-ports/)），一定要先备份原来的源文件。
