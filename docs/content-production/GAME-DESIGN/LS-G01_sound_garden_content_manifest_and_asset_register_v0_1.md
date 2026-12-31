# MontiSprout — LS-G01 Sound Garden: Content Manifest & Asset Register (v0.1)

**Parent specification:** [LS-G01 Sound Garden Production Specification](LS-G01_sound_garden_production_spec_v0_1.md)  
**Status:** E0 draft; no final recordings, illustrations or Figma assets are approved.  
**Language scope:** English and MSA Arabic.  
**Boundary:** No runtime integration or catalogue change.

## 1. Stable content IDs

| ID | Type | Purpose | Required locales |
|---|---|---|---|
| LS01.INTRO | UI string | Welcome instruction | en, ar |
| LS01.DEMO | UI string | Demonstration instruction | en, ar |
| LS01.PROMPT | UI string | Child task prompt | en, ar |
| LS01.REPLAY | UI string | Replay action | en, ar |
| LS01.CORRECT | UI string | Positive feedback | en, ar |
| LS01.TRY_AGAIN | UI string | Neutral retry prompt | en, ar |
| LS01.NAME_BELL | UI string | Name bell source | en, ar |
| LS01.NAME_WATER | UI string | Name pouring-water source | en, ar |
| LS01.NAME_BIRD | UI string | Name bird source | en, ar |
| LS01.NAME_STEPS | UI string | Name footsteps source | en, ar |
| LS01.FINISH | UI string | Calm completion message | en, ar |
| SG-SND-01..06 | Audio asset | Candidate familiar sound recordings | Locale-neutral sound; metadata per source |
| SG-IMG-01..06 | Illustration asset | Sound-source picture | Shared base artwork; locale-safe layout |
| SG-CHAR-01 | Character asset | Friendly guide | Shared |
| SG-BG-01 | Background asset | Calm garden scene | Shared |
| SG-UI-REPLAY | UI component | Replay control | Shared |
| SG-UI-CHOICE | UI component | Large picture choice card | Shared |
| SG-UI-FEEDBACK | UI component | Neutral success/retry feedback | Shared |

## 2. Initial authored round manifest

The first prototype uses four sounds only. The remaining two are reserved alternatives until listening clarity and age-fit review.

| Round ID | Target asset | Correct picture | Distractor picture | Learning purpose |
|---|---|---|---|---|
| SG-R01 | SG-SND-01 bell | SG-IMG-01 bell | SG-IMG-02 water | Demonstrate one clear contrast |
| SG-R02 | SG-SND-03 bird | SG-IMG-03 bird | SG-IMG-04 footsteps | Match a new familiar sound |
| SG-R03 | SG-SND-02 water | SG-IMG-02 water | SG-IMG-01 bell | Revisit target with changed choice position |
| SG-R04 | SG-SND-04 footsteps | SG-IMG-04 footsteps | SG-IMG-03 bird | Transfer to another sound pair |

The content manifest must store correct-choice position independently of the answer key so that the target is not always left/right or first/second. Do not generate random distractors at runtime until the approved content model and validation rules exist.

## 3. Audio asset acceptance

For every final recording, record:
- Stable asset ID and filename.
- Source/creator and licence/permission evidence.
- Recording date and editor/version.
- Duration and format.
- Loudness normalisation method and measured peak.
- Confirmation that there are no abrupt peaks, clipping, frightening elements or unnecessary background sounds.
- Review status on ordinary phone speakers and with headphones.
- Accessibility alternative and transcript/description.

No sound asset is approved merely because its source is familiar. The recording must be clearly distinguishable without being exaggerated or startling.

## 4. Illustration asset acceptance

Each picture must:
- Depict the actual sound source clearly and recognisably.
- Have a distinct silhouette and visual identity at small phone size.
- Avoid relying on colour alone.
- Use a calm, uncluttered composition and consistent perspective.
- Avoid decorative animation that gives away the answer before the child listens.
- Remain understandable in LTR and RTL layouts.
- Be culturally reviewed where an object, animal or household item may not be familiar across locales.

## 5. Asset naming convention

Use:
- Audio: `ms_ls_g01_snd_01_bell_v001.ext`
- Illustration: `ms_ls_g01_img_01_bell_v001.ext`
- Character: `ms_ls_g01_char_01_guide_v001.ext`
- Background: `ms_ls_g01_bg_01_garden_v001.ext`
- Locale strings: stable IDs in locale files, not duplicated IDs per language.

Do not place language codes in shared non-verbal audio/illustration filenames. Do place locale codes in language-specific voice recordings once those are commissioned.

## 6. Localization and voice production notes

- The sound effects themselves should remain the same across locales unless a recording is culturally or linguistically ambiguous.
- Spoken labels and instructions require independent native English and MSA review.
- Keep sound effects and spoken prompts on separate tracks so they can be independently muted or replayed.
- Never mix the target sound under the spoken prompt in a way that masks it.
- Provide captions/text labels as an accessibility support without revealing the answer prematurely.
- No synthetic voice is approved as final production audio by this document.

## 7. Production checklist

| Item | Status |
|---|---|
| Learning objective and interaction flow | Drafted in parent specification |
| Stable content IDs | Drafted |
| Four-round manifest | Drafted |
| Final audio recordings | Not created/approved |
| Audio rights records | Pending |
| Final illustrations | Not created/approved |
| Figma frames | Not created |
| English native review | Pending |
| MSA native review | Pending |
| Educator review | Pending |
| Accessibility review | Pending |
| Prototype walkthrough | Pending |
| Child/caregiver formative review | Not conducted |
| Runtime implementation | Not started; separate approval required |

**Evidence status:** E0 — planning artefact only.
