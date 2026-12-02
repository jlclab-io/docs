---
title: Install OpenCV on Ubuntu
sidebar_label: OpenCV on Ubuntu
description: Install Python OpenCV and libopencv on the TaishanPi 1M Ubuntu image and build a C++ test program.
---

# Install OpenCV on Ubuntu

Applies to: the LCKFB vendor Ubuntu image. Not tested on Armbian. From the LCKFB wiki: [Install OpenCV on Ubuntu](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-ubuntu-install-opencv.html).

Contributed to the LCKFB wiki by 李先生.

:::note
The JLCLab TaishanPi 1M needs a network connection for every step.
:::

## Install Python OpenCV {#install-python-opencv}

Update the packages:

```
sudo apt update && sudo apt upgrade
```

Install aptitude:

```
sudo apt-get install aptitude
```

Install python3-opencv:

```
sudo aptitude install python3-opencv
```

Check: start Python,

```
python3
```

then enter

```
import cv2
```

and print the version. A version number means the installation worked.

```
print(cv2.__version__)
```

## Install libopencv {#install-libopencv}

Update the packages:

```
sudo apt update && sudo apt upgrade
```

Install:

```
sudo apt-get install *libopencv*
```

If that fails, use `sudo apt-get install libopencv-*`.

### Example: flip an image {#example-flip-an-image}

This program flips a JPG image. Write `flip_image.cpp` on the PC:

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

Copy the image and `flip_image.cpp` to the board; the wiki uses `/home/lckfb`.

Install g++:

```
sudo apt-get install g++
```

Compile:

```
g++ flip_image.cpp -o flip_image `pkg-config --cflags --libs opencv4`
```

This creates the executable `flip_image`. Run it:

```
sudo ./flip_image LCKFB.jpg LCKFB_flipped.jpg
```

It reads `LCKFB.jpg`, flips it vertically and saves the result as `LCKFB_flipped.jpg` in the same directory. Copy `LCKFB_flipped.jpg` to the PC to check it; a flipped image means libopencv works.

## Troubleshooting {#troubleshooting}

If apt keeps reporting network errors, switch to the Tsinghua mirror ([https://mirrors.tuna.tsinghua.edu.cn/help/ubuntu-ports/](https://mirrors.tuna.tsinghua.edu.cn/help/ubuntu-ports/)). Back up the original sources file first.
