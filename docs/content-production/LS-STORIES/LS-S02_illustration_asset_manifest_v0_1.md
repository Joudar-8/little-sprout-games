# LS-S02 — Story Illustration Asset Manifest (v0.2)

**Story:** The Little Seed That Found a Spot  
**Arabic:** البذرة الصغيرة التي وجدت مكانها  
**Age band:** Little Sprout (3–4)  
**Languages:** English (en-US) and Modern Standard Arabic (MSA)  
**Repository branch:** `content-production-ce-u01-v0-1`  
**Manuscript source:** `docs/content-production/LS-STORIES/LS_bilingual_story_manuscripts_v0_1.md` — LS-S02 section  
**Figma file:** [MontiSprout — LS-S02 Story Illustrations](https://www.figma.com/design/niadyYOao5sTPFaTszPW0n/Untitled?node-id=3-2)  
**Figma page:** `3:2 — LS-S02 — Story Illustrations`  
**Status:** Eight JPG scene illustrations are present and their story-to-image matches were explicitly confirmed by the owner on 1 January 2027. A distinct bilingual LS-S02 runtime entry has been added on the content-production branch with the eight images in order. Native-language editorial review, final voice recording/listening QA and release approval remain open.

## 1. Scene-to-manuscript mapping

| Order | Figma frame | Scene/frame name | Manuscript beat | Planned export filename | Status |
|---:|---|---|---|---|---|
| 1 | `3:3` | The Busy Garden | The seed wants a place; sunflower, pumpkin leaf and bean plant already occupy different parts of the garden. | `ls-s02-01-the-busy-garden.png` | Generated in Figma; mapped |
| 2 | `3:4` | The Seed Feels Small | The seed sees the busy garden and does not want to push anyone. | `ls-s02-02-the-seed-feels-small.png` | Generated in Figma; mapped |
| 3 | `3:5` | The Gardener Listens | The gardener notices the seed's concern and listens kindly. | `ls-s02-03-the-gardener-listens.png` | Generated in Figma; mapped |
| 4 | `3:6` | Notice What Each Plant Needs | Show the sunflower's sunshine, the pumpkin leaf's spreading room and the bean plant climbing by the fence. | `ls-s02-04-notice-what-each-plant-needs.png` | Generated in Figma; mapped |
| 5 | `3:7` | A Little Patch Beside the Path | The gardener moves a loose garden marker and identifies a small patch of warm soil beside the path. | `ls-s02-05-a-little-patch-beside-the-path.png` | Generated in Figma; mapped |
| 6 | `3:8` | A Sunny Spot for the Seed | The gardener shows the seed a sunny patch beside the path and asks if it would be suitable. | `ls-s02-06-a-sunny-spot-for-the-seed.png` | Generated in Figma; mapped to revised beat |
| 7 | `3:9` | The Seed in Its New Spot | The seed is planted in its new sunny place while the other plants remain in place. | `ls-s02-07-the-seed-in-its-new-spot.png` | Generated in Figma; revised image uploaded and visually checked |
| 8 | `3:10` | A Place for One More | Warm closing garden; the seedling has a slightly taller shoot and a place of its own. | `ls-s02-08-a-place-for-one-more.png` | Generated in Figma; revised image uploaded and visually checked |

## 2. Continuity locks

- Keep the same little chestnut-brown seed with a cream side stripe and a two-leaf green shoot.
- Keep the same sunflower: yellow petals and a golden-brown centre.
- Represent the pumpkin with its broad leaf; do not introduce a pumpkin fruit.
- Keep the bean plant climbing beside the wooden fence; do not add bean pods.
- Keep the gardener as the same kind adult woman.
- Preserve the same garden geography, light direction, palette and illustration technique across all eight frames.
- Do not add text, labels, speech bubbles or typography inside the illustrations.
- Keep the seed small in the final frame. It already has a green shoot at the beginning; show it lifting or growing slightly taller, not beginning germination from zero. Do not depict a mature plant or fruiting harvest.

## 3. Editorial decision and current approval boundary

The owner approved changing the story concept from waiting for a turn to finding a suitable place to grow. The bilingual manuscript was updated in `LS_bilingual_story_manuscripts_v0_1.md` under the title “The Little Seed That Found a Spot” / “البذرة الصغيرة التي وجدت مكانها”. The revised text removes the “turn” exchange, simplifies read-aloud language for ages 3–4, uses a little wooden stick as the garden marker, adds a gentle “Drip, drop!” / «قطرة، قطرة!» sensory moment, and retains the closing idea that the garden has room for one more.

The seed already has a small green shoot in the opening. The closing therefore shows it lifting its shoot slightly, not starting germination from zero. The owner has approved the direction and requested the manuscript update; this is not a claim of independent native-editor, specialist, child-testing or final art-direction approval.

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
- [x] Owner approval of the revised story direction and request to update the bilingual manuscript.
- [x] Bilingual manuscript updated in the master story manuscript file.
- [x] Eight JPG assets uploaded to GitHub and visually checked (revised 7.jpg and 8.jpg included).
- [x] Add a distinct LS-S02 runtime story entry with eight mapped illustrations.
- [ ] Complete final editorial/native-language read-aloud review and art-direction sign-off.
- [x] Add English and MSA page text, localized image descriptions and the same eight images in story order.\n- [x] Add responsive illustration rendering to the story reader.\n- [x] Add localization and image-presence regression checks.\n- [ ] Verify EN and MSA story reading with all eight images in a real browser on phone and desktop.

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
| 6 | `public/assets/stories/LS-S02/6.jpg` | A Sunny Spot for the Seed | Seed and gardener face one another as the gardener offers a suitable sunny patch; text now asks “Would this place be good for you?” |
| 7 | `public/assets/stories/LS-S02/7.jpg` | The Seed in Its New Spot | The seed is visible in its sunny patch while the other plants remain in place |
| 8 | `public/assets/stories/LS-S02/8.jpg` | A Place for One More | Warm closing garden; the seedling has a recognizable face and a slightly taller shoot |

**Language behaviour:** use the same eight image paths and scene order for English and MSA Arabic. The image is language-neutral; render the corresponding localized text separately.

**Important boundary:** this is a confirmed documentation/asset mapping, not a runtime connection. The current `src/stories.js` entry `story_little_seed` is the different three-page “The Little Seed’s Morning” story. Do not attach these images to it. Create a separate LS-S02 runtime entry only after the owner approves the final bilingual LS-S02 manuscript and its title/story logic.


## 7. Runtime integration record (1 January 2027)

- Runtime story ID: `story_ls_s02_seed_found_spot` (distinct from legacy `story_little_seed`).
- Age level: Little Sprout (3–4).
- Locales available: `en-US` and `ar` (MSA) only. Other locales intentionally do not show this story until separately translated and reviewed.
- Eight pages use `1.jpg` through `8.jpg` in the confirmed visual order.
- Each image has localized alternative text; story copy remains separate from the artwork.
- The existing reader's Listen control remains user-initiated and reads the current page; existing stop/replay/mute behaviour is retained.
- The new images are rendered responsively in the story stage; pages without an image retain their existing emoji presentation.
- Regression tests now assert bilingual availability, intentional unavailability in untranslated locales, eight non-empty image files, localized alt text and no autoplay.
- Verification status: source and tests committed on the content-production branch. Automated execution and real-device visual/audio playback still need to be run before calling this release-ready.
