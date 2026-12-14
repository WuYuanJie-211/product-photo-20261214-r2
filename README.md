# The Product Photo Prompt Formula

A reusable formula for generating commercial product photos with an image model. Fill in the bracketed slots — product, camera angle, lens, background, lighting, and style — and the fixed tail (sharp focus, micro-textures, soft contact shadow, 8k hero-shot finish) keeps every result looking like a clean e-commerce listing image. A worked example with wireless earbuds shows the formula filled in.

Entry for the make.fun bounty:

- Bounty: https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b
- Rank: https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/rank/WuYuanJie-211/product-photo-20261214-r2
- Reward: https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/reward/WuYuanJie-211/product-photo-20261214-r2

## How to use

1. Copy the template sentence.
2. Replace `[PRODUCT]` with your item, `[CAMERA ANGLE]` with a viewpoint (for example a 3/4 eye-level angle), `[LENS]` with a lens choice, `[BACKGROUND]` with the set, `[LIGHTING]` with the light setup, and `[STYLE]` with the look you want.
3. Leave the fixed tail unchanged — it carries the sharpness, texture, shadow, and resolution cues that make the shot read as a hero product photo.

Run with `node main.ts`; it writes the entry text to `/output/entry.txt`.
