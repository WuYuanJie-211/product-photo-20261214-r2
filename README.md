# The Product Photo Prompt Formula

A reusable formula for generating commercial product photos with an image model. Fill in the bracketed slots — product, camera angle, lens, background, lighting, and style — and the fixed tail (sharp focus, micro-textures, soft contact shadow, 8k hero-shot finish) keeps every result looking like a clean e-commerce listing image. A worked example with wireless earbuds shows the formula filled in.

[![make.fun · u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/WuYuanJie-211/product-photo-20261214-r2/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/WuYuanJie-211/product-photo-20261214-r2/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

## How to use

1. Copy the template sentence.
2. Replace `[PRODUCT]` with your item, `[CAMERA ANGLE]` with a viewpoint (for example a 3/4 eye-level angle), `[LENS]` with a lens choice, `[BACKGROUND]` with the set, `[LIGHTING]` with the light setup, and `[STYLE]` with the look you want.
3. Leave the fixed tail unchanged — it carries the sharpness, texture, shadow, and resolution cues that make the shot read as a hero product photo.

Run with `node main.ts`; it writes the entry text to `/output/entry.txt`.

Tip: change one slot at a time when A/B testing variants, so you can tell which change moved the result.
