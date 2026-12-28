![MultiView VSR · Multi-View Chinese Lipreading Dataset](assets/cover.svg)

# MultiView VSR · Multi-View Chinese Lipreading Dataset

**English** · [简体中文](README.zh-CN.md) · [Project website](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/en.html) · [中文展示页](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/?lang=zh) · [Dataset access](#dataset-access)

[Sample clips](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/en.html#samples) · [Seven views](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/en.html#views) · [Statistics](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/en.html#statistics) · [Splits](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/en.html#splits) · [Frame selection](#selecting-a-frame-by-timestamp) · [Quality checks](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/en.html#quality)

MultiView VSR captures the same Chinese utterance from up to seven viewpoints. Each labeled clip includes a **256 × 256 head crop**, a **96 × 96 lower-face crop** and character-level timestamps for comparing frontal, oblique and profile views.

## Processed dataset

| Speakers after deduplication | Recording groups | Labeled clips | Groups with all seven views |
| ---: | ---: | ---: | ---: |
| **59** | **20,122** | **140,850** | **20,118 (99.98%)** |

A recording group brings together files with the same speaker and filename across cameras. A labeled clip pairs a single view’s MP4 with its JSON annotation. The two crops count as one clip. Four groups lack the `z45` video.

## Recordings awaiting processing

Recordings from **100 additional speakers** total **200 hours** for a single view and **1,400 hours** across all seven views. These figures cover only the new recordings. The clip counts and train/test splits refer to the 59 speakers in the processed set.

## Dataset access

To request access to MultiView VSR, email [18855160551@163.com](mailto:18855160551@163.com).

## Sample clips

[![Watch four grayscale lip-region clips](assets/samples/strip.jpg)](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/en.html#samples)

[Watch the four clips](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/en.html#samples) individually at 25 fps, in slow motion or frame by frame. Each preview shows only the lip region in grayscale. We removed the audio tracks, backgrounds, original file identifiers and recording metadata. These edits cannot guarantee anonymity.

The public repository includes the website, documentation and four processed previews. The repository does not distribute raw recordings, full annotations, the LMDB database or split manifests. To view the site locally, open `en.html` in a browser. No build step is required.

## Speech and text

| Corpus | Recording groups | Share of groups | Labeled clips |
| :--- | ---: | ---: | ---: |
| General | 11,697 | 58.13% | 81,879 |
| Safety | 5,281 | 26.24% | 36,967 |
| Independent scripts | 3,144 | 15.62% | 22,004 |
| **Total** | **20,122** | **100%** | **140,850** |

- **By recording group.** Each speaker contributed 35–540 groups, with a median of 434. Taking the most frequent reference script across each group’s views yields 20,122 distinct scripts, 82,065 sentences and 520,804 non-whitespace characters. Tokenization with jieba 0.42.1 yields 27,160 distinct words.
- **Across views.** The 140,850 JSON files contain 574,412 sentence annotations and 3,627,983 timestamped characters. For each entry in `sentences[]`, `reference_text` holds the reference script and `text` holds the view-specific annotation. Each entry in `chars[]` gives a character’s `start` and `end` in milliseconds.

## Seven views and audio

[Explore the view codes](https://zhangjinrui1999.github.io/MultiView-VSR-Dataset/en.html#views). Each crop stream contains 26,574,926 frames. Within one view, the head and lower-face crops share frame indices and presentation timestamps (PTS).

| View code | Camera position | Labeled clips | Frames per crop stream | Clips with AAC audio |
| :--- | :--- | ---: | ---: | ---: |
| `l90` | Left 90° | 20,122 | 3,790,564 | 0 |
| `l45` | Left 45° | 20,122 | 3,779,377 | 3,144 |
| `z` | Frontal | 20,122 | 3,810,699 | 3,144 |
| `r45` | Right 45° | 20,122 | 3,794,773 | 3,144 |
| `r90` | Right 90° | 20,122 | 3,811,284 | 0 |
| `z45` | Frontal, 45° downward tilt | 20,118 | 3,795,078 | 3,140 |
| `l4545` | Left 45°, 45° downward tilt | 20,122 | 3,793,151 | 3,144 |
| **Total** | | **140,850** | **26,574,926** | **15,716** |

AAC audio is present in **11.16%** of labeled MP4s, all from six speakers in the independent scripts corpus. For audiovisual experiments, read the audio from the corresponding MP4. The LMDB contains individually encoded WebP frames, labels and metadata.

All lower-face videos and 134,562 head videos use H.264. The other 6,288 head videos use MPEG-4 Part 2 and come from `l90` and `r90`.

## Train and test splits

Each 9∶1 split keeps all views of a recording together. Training contains **18,110 groups (126,766 clips)** and testing contains **2,012 groups (14,084 clips)**. Every test group has all seven views. Use the training and test lists from the same split.

| Split | Evaluation goal | Speakers (train / test) | Test vocabulary coverage |
| :--- | :--- | ---: | ---: |
| **A** | Generalization to unseen speakers | 52 / 7 | 81.77% |
| **B** | Stratification by speaker and corpus | 59 / 59 | 91.12% |
| **C** | Cover more training words in the test set | 59 / 59 | 80.57% |
| **D** | New scripts composed of familiar words | 59 / 59 | 100% |

Only **A** keeps training and test speakers disjoint. **Test vocabulary coverage** is the percentage of distinct words in the test reference scripts that also appear in training. It measures lexical overlap. Recognition accuracy requires a separate evaluation.

- In **D**, all 4,839 distinct test words appear in training. Coverage falls to 76.77% for word bigrams and 50.96% for trigrams.
- In **C**, the test set covers 42.57% of distinct **training** words, the highest share across the four splits. This reverses the denominator used in the table.

## Selecting a frame by timestamp

**Match each view to its own annotation.** For the character 大 in one recording, the frame nearest the midpoint of its annotation has a PTS of **1,480 ms** in `l45` and **1,920 ms** in `z`. The same frame index in two views can correspond to different characters. Some videos also begin at a nonzero PTS.

This standalone Python example uses synthetic timestamps in milliseconds. For a labeled clip, use the selected character from `sentences[].chars[]` and that view’s actual frame PTS values in presentation order. The zero-based index selects both crops in that view.

```python
def nearest_frame(pts_ms, char):
    midpoint = (char["start"] + char["end"]) / 2
    return min(enumerate(pts_ms), key=lambda item: abs(item[1] - midpoint))

pts_ms = [40, 80, 120, 160, 200]
char = {"start": 95, "end": 157}
index, timestamp = nearest_frame(pts_ms, char)
print(index, timestamp)  # 2 120
```

## Quality checks

| Check | Findings |
| :--- | :--- |
| Pairing | Of the 75 speakers in the original batch, 59 remained after deduplication. The retained files include 140,885 head videos and 140,854 JSON annotations. The paired counts exclude 35 videos without labels and 4 labels without videos. |
| Recording review | 296 groups were assigned to training only due to missing views, possible numbering errors, timing offsets or script differences. A separate check found 1,060 complete groups in which the longest and shortest views differed by at least 25 frames. |
| Annotation timing | The last sentence extends beyond the video in 214 clips from 181 groups. Of these clips, 113 have an original `review_flag` of 0. The test sets of A, B, C and D contain 0, 14, 21 and 10 affected clips, respectively. |
| Lower-face crops | Automatic checks flagged 2,451 clips for possible occlusion, lips leaving the frame or unstable tracking. Of these, 533 have high priority and 1,918 have standard priority. These alerts are independent of the recording-level `review_flag`. |
