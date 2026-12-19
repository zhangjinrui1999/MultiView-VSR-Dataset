![MultiView VSR · Chinese visual speech dataset](assets/cover.svg)

# MultiView VSR

**English** · [简体中文](README.zh-CN.md) · [Watch sample clips](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/?lang=en#samples) · [Compare the seven views](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/?lang=en#views)

How much of a lip closure can you see from 75°? **MultiView VSR** is a Chinese visual speech recognition dataset that captures each utterance with seven synchronized cameras. The recordings can be aligned frame by frame, so researchers can compare the same lip movement across viewpoints without asking a speaker to repeat it.

## Sample clips

[![Preview of four grayscale clips cropped to the lips](assets/samples/strip.jpg)](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/?lang=en#samples)

The [sample viewer](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/?lang=en#samples) presents four clips separately. Each shows only the lip region in grayscale at 25 fps. Slow down playback or step through individual frames to see how the lips move.

We removed the audio tracks, backgrounds, original file identifiers and recording metadata. These edits do not guarantee anonymity. The raw recordings remain outside this repository.

## Speakers and dialogue

Around **100 speakers** took part. The dialogue covers **40 everyday scenarios**, each with **10–20 subscenarios**. The scripts draw on material collected online and AI-generated conversations, with no fixed sentence templates.

## Camera views

The labels below identify the views in the interactive display. Horizontal angles are measured from the frontal view. The two upward-facing cameras look up at the speaker from below.

| View | Horizontal angle | Upward tilt |
| :--- | ---: | ---: |
| H0 | 0° | 0° |
| H30 | 30° | 0° |
| H45 | 45° | 0° |
| H60 | 60° | 0° |
| H75 | 75° | 0° |
| E0 | 0° | 15° |
| E45 | 45° | 15° |

## Research questions

- **Horizontal angle.** Which speech segments become harder to recognize as the view moves from H0 to H75? Compare errors on the same utterances across all five level cameras.
- **Upward tilt.** Does a 15° tilt affect recognition differently from the front and at 45°? Compare the change from H0 to E0 with the change from H45 to E45.

## Viewing the project

The [interactive camera diagram](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/?lang=en#views) uses a computer-generated point cloud. To explore locally, open [index.html](index.html) in a browser from the project folder. No build step is required.
