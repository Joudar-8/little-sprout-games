# LS-S02 — Story illustration assets

**Story:** The Little Seed That Found a Spot  
**Arabic:** البذرة الصغيرة التي وجدت مكانها  
**Level:** Little Sprout (ages 3–4)  
**Branch:** `content-production-ce-u01-v0-1`

## Confirmed image-to-scene order

The eight JPG files below were individually opened and visually matched to the LS-S02 manuscript scenes. Use the same image order for English and Modern Standard Arabic; render localized story text separately.

| Order | File | Scene |
|---:|---|---|
| 1 | `1.jpg` | The Busy Garden |
| 2 | `2.jpg` | The Seed Feels Small |
| 3 | `3.jpg` | The Gardener Listens |
| 4 | `4.jpg` | Notice What Each Plant Needs |
| 5 | `5.jpg` | A Little Patch Beside the Path |
| 6 | `6.jpg` | A Sunny Spot for the Seed |
| 7 | `7.jpg` | The Seed in Its New Spot |
| 8 | `8.jpg` | A Place for One More |

## Review boundary

- Current assets are JPGs named `1.jpg` through `8.jpg`; earlier planned descriptive PNG names are not present.
- The owner approved the revised story direction and the bilingual manuscript was updated. The scene mapping below reflects “finding a suitable place to grow,” not waiting for a turn.
- The owner explicitly confirmed that all eight pictures match their corresponding story scenes on 1 January 2027. This closes scene matching, not final art-direction sign-off or native-language editorial review.
- Do not attach these images to the existing `story_little_seed` entry in `src/stories.js`; that is a different three-page story.
- A distinct LS-S02 story entry is now integrated on this content-production branch as `story_ls_s02_seed_found_spot`; it does not overwrite the legacy `story_little_seed` entry.
- The seed has a small green shoot from the opening; the closing scene should show it lifting or growing slightly taller, not germinating from zero.


## Runtime status

- Eight illustrated pages are connected to the distinct LS-S02 entry in story order.
- English (en-US) and Modern Standard Arabic (ar) are available. Other locales remain hidden for this story until translated and reviewed.
- Localized image descriptions are provided separately from the visible story text.
- The story reader uses the existing user-initiated Listen control; narration is not autoplayed.
- The bilingual read-aloud script and recording direction are in `docs/content-production/LS-STORIES/LS-S02_read_aloud_audio_script_v0_1.md`.
- Native-speaker review, final audio recording/listening review, automated test execution and real-device visual QA remain before release approval.
