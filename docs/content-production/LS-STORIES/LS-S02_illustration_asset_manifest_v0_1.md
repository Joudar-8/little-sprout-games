# LS-S02 — Story Illustration Asset Manifest (v0.1)

**Story:** The Little Seed That Needed a Turn  
**Arabic:** البذرة الصغيرة التي انتظرت دورها  
**Age band:** Little Sprout (3–4)  
**Languages:** English (en-US) and Modern Standard Arabic (MSA)  
**Repository branch:** `content-production-ce-u01-v0-1`  
**Manuscript source:** `docs/content-production/LS-STORIES/LS_bilingual_story_manuscripts_v0_1.md` — LS-S02 section  
**Figma file:** [MontiSprout — LS-S02 Story Illustrations](https://www.figma.com/design/niadyYOao5sTPFaTszPW0n/Untitled?node-id=3-2)  
**Figma page:** `3:2 — LS-S02 — Story Illustrations`  
**Status:** Eight JPG scene illustrations are present in `public/assets/stories/LS-S02/` and have been visually checked against the eight manuscript beats. Scene mapping is confirmed provisionally. Manuscript and runtime approval remain open.

## 1. Scene-to-manuscript mapping

| Order | Figma frame | Scene/frame name | Manuscript beat | Planned export filename | Status |
|---:|---|---|---|---|---|
| 1 | `3:3` | The Busy Garden | The seed wants a place; sunflower, pumpkin leaf and bean plant already occupy different parts of the garden. | `ls-s02-01-the-busy-garden.png` | Generated in Figma; mapped |
| 2 | `3:4` | The Seed Feels Small | The seed sees the busy garden and does not want to push anyone. | `ls-s02-02-the-seed-feels-small.png` | Generated in Figma; mapped |
| 3 | `3:5` | The Gardener Listens | The gardener notices the seed's concern and listens kindly. | `ls-s02-03-the-gardener-listens.png` | Generated in Figma; mapped |
| 4 | `3:6` | Notice What Each Plant Needs | Show the sunflower's sunshine, the pumpkin leaf's spreading room and the bean plant climbing by the fence. | `ls-s02-04-notice-what-each-plant-needs.png` | Generated in Figma; mapped |
| 5 | `3:7` | A Little Patch Beside the Path | The gardener moves a loose garden marker and identifies a small patch of warm soil beside the path. | `ls-s02-05-a-little-patch-beside-the-path.png` | Generated in Figma; mapped |
| 6 | `3:8` | May I Have a Turn Here? | The seed asks politely about the available place; the gardener welcomes it. | `ls-s02-06-may-i-have-a-turn-here.png` | Generated in Figma; mapped; wording needs editorial review |
| 7 | `3:9` | Everyone Has Room | Sunflower, pumpkin leaf and bean plant continue growing in their respective spaces; the seed has a suitable place too. | `ls-s02-07-everyone-has-room.png` | Generated in Figma; mapped |
| 8 | `3:10` | The Seed Begins to Grow | The seed remains small, with a modestly taller shoot; the garden does not magically expand. | `ls-s02-08-the-seed-begins-to-grow.png` | Generated in Figma; corrected final frame; mapped |

## 2. Continuity locks

- Keep the same little chestnut-brown seed with a cream side stripe and a two-leaf green shoot.
- Keep the same sunflower: yellow petals and a golden-brown centre.
- Represent the pumpkin with its broad leaf; do not introduce a pumpkin fruit.
- Keep the bean plant climbing beside the wooden fence; do not add bean pods.
- Keep the gardener as the same kind adult woman.
- Preserve the same garden geography, light direction, palette and illustration technique across all eight frames.
- Do not add text, labels, speech bubbles or typography inside the illustrations.
- Keep the seed small in the final frame. Do not depict a mature plant or fruiting harvest.

## 3. Editorial hold before production approval

The current bilingual manuscript is explicitly marked as an owner-review draft (E0). The internal editorial review identifies a high-priority story-logic issue: a seed/plant does not literally take turns occupying soil. The recommended direction is to keep the theme of making room fairly, but shift the seed's request from “a turn” toward “a suitable place where I can grow,” with the gardener checking light and space.

This does not invalidate the eight illustrations as visual drafts. It does mean Spread 6's “turn” wording and the final text-to-image alignment must remain provisional until the manuscript is revised and approved. Do not silently rewrite the manuscript or claim specialist/native-editor approval.

## 4. Export and integration plan

After manuscript revision and owner approval:

1. Export each Figma frame separately as PNG at its native 16:9 size.
2. Place the eight files in `public/assets/stories/LS-S02/` using the exact filenames above.
3. Verify that all eight files open, are non-empty, and match the intended scene.
4. Add the eight image paths to the LS-S02 story data with stable page order for both English and Arabic.
5. Keep story text outside the image files so LTR/RTL layout remains controlled by the app.
6. Run story-locale, image-loading, mobile-layout and accessibility checks before enabling the story in the child-facing catalogue.

**Important runtime distinction:** the current `src/stories.js` entry `story_little_seed` is a different, three-page story titled “The Little Seed’s Morning”. It is not this LS-S02 manuscript. Do not attach these eight images to that existing story or overwrite it. LS-S02 needs its own story-data entry after its bilingual manuscript is approved.

## 5. Current completion boundary

- [x] Eight Figma frames generated and named in story order.
- [x] Figma frame IDs recorded.
- [x] English/MSA manuscript location confirmed.
- [x] Scene-to-manuscript mapping documented.
- [ ] Owner editorial approval of the revised LS-S02 manuscript.
- [ ] Export eight PNG files from Figma.
- [ ] Add binary assets to GitHub.
- [ ] Add a distinct LS-S02 runtime story entry.
- [ ] Verify EN and MSA story reading with all eight images.

No runtime source, production asset folder, catalogue, audio or release configuration has been changed by this manifest.


## 6. Verified GitHub image-to-story connection (1 January 2027)

The eight uploaded JPG files were opened individually from the production asset folder and matched to the following manuscript scenes. These paths are the authoritative current asset references; the earlier planned PNG filenames above are superseded by the actual JPG uploads.

| Story order | Current asset path | Connected manuscript scene | Visual match |
|---:|---|---|---|
| 1 | `public/assets/stories/LS-S02/1.jpg` | The Busy Garden | Busy shared garden; sunflower, broad pumpkin leaf, bean plant and seed are visible |
| 2 | `public/assets/stories/LS-S02/2.jpg` | The Seed Feels Small | Seed appears small among the established plants |
| 3 | `public/assets/stories/LS-S02/3.jpg` | The Gardener Listens | Gardener kneels at the seed's level and listens |
| 4 | `public/assets/stories/LS-S02/4.jpg` | Notice What Each Plant Needs | Gardener gestures toward the different plants and their growing spaces |
| 5 | `public/assets/stories/LS-S02/5.jpg` | A Little Patch Beside the Path | Gardener marks/prepares a small patch beside the path |
| 6 | `public/assets/stories/LS-S02/6.jpg` | May I Have a Turn Here? | Seed and gardener face one another in a welcoming exchange; wording remains subject to editorial revision |
| 7 | `public/assets/stories/LS-S02/7.jpg` | Everyone Has Room | The seed has a separate patch while the other plants remain in place |
| 8 | `public/assets/stories/LS-S02/8.jpg` | The Seed Begins to Grow | Seed has a modestly taller shoot; gardener and garden remain present |

**Language behaviour:** use the same eight image paths and scene order for English and MSA Arabic. The image is language-neutral; render the corresponding localized text separately.

**Important boundary:** this is a confirmed documentation/asset mapping, not a runtime connection. The current `src/stories.js` entry `story_little_seed` is the different three-page “The Little Seed’s Morning” story. Do not attach these images to it. Create a separate LS-S02 runtime entry only after the owner approves the final bilingual LS-S02 manuscript and its title/story logic.
