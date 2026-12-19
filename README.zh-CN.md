![MultiView VSR · 中文多视角唇语数据集](assets/cover.svg)

# MultiView VSR

[English](README.md) · **简体中文** · [观看实拍样例](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/?lang=zh#samples) · [对比七个机位](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/?lang=zh#views)

从侧面 75° 看过去，还能看清双唇闭合的瞬间吗？**MultiView VSR** 是面向中文唇语识别的多视角数据集。七台相机同步记录说话人的同一次发音，七路视频可逐帧对齐。研究者可以直接对照不同视角下的同一个唇部动作，避免重复发音带来的动作差异。

## 实拍样例

[![四段灰度唇部短片预览](assets/samples/strip.jpg)](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/?lang=zh#samples)

[样例播放器](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/?lang=zh#samples)单独展示四段实拍短片。每段仅保留唇部区域，画面为灰度，帧率为 25 fps。可慢放或逐帧查看双唇的开合过程。

我们已移除原音轨、背景、原文件标识和拍摄元数据。这些处理无法保证完全匿名。仓库未上传原始数据。

## 说话人与对话内容

约 **100 名说话人**参与录制。对话覆盖 **40 个日常生活场景**，每个场景包含 **10–20 个子场景**。对话脚本来自网络收集的素材和 AI 生成的对话，句式不固定。

## 机位设置

下表列出展示页使用的机位代号。水平角以正面为 0°。五个平视机位覆盖从正面到侧面的不同角度，另两个机位从下方向上仰拍。

| 机位 | 水平角 | 仰角 |
| :--- | ---: | ---: |
| H0 | 0° | 0° |
| H30 | 30° | 0° |
| H45 | 45° | 0° |
| H60 | 60° | 0° |
| H75 | 75° | 0° |
| E0 | 0° | 15° |
| E45 | 45° | 15° |

## 可以研究哪些问题

- **水平角的影响。** 从正面到侧面，哪些发音片段更容易识别出错？可以在五个平视机位上逐句对照同一次发音的识别结果。
- **仰角的影响。** 同样仰拍 15°，正面和侧面 45° 的识别表现会受到多大影响？可以分别计算 H0 与 E0、H45 与 E45 的识别误差之差，再比较两组结果。

## 浏览项目

[交互式机位示意图](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/?lang=zh#views)中的人脸点云由程序生成。如需本地浏览，用浏览器打开项目目录中的 [index.html](index.html) 即可，无需构建。
