# CE-G13 Isolated Interactive Prototype (v0.1)

**Branch:** `prototype-ce-g13-isolated-v0-1`  
**Path:** `public/prototypes/ce-g13/`  
**Purpose:** A self-contained, review-only browser prototype for the Curious Explorer (4–5) listening unit.

## Open locally

Run the repository's normal Vite development server:

```bash
npm install
npm run dev
```

Then open `/prototypes/ce-g13/index.html` on the same host. The files are in Vite's `public` directory and are copied unchanged to the production build output. This is not yet linked from the MontiSprout child hub or Android navigation.

## Included

- English sequence: rhyme (cat/hat, bee/tree), syllable listening (apple, banana), initial-sound noticing (moon/mouse).
- MSA Arabic sequence: two independently authored initial-sound rounds (باب/بَطَّة and شمس/شَجَرة).
- Spike the hedgehog visual, illustrated choice cards, spoken target and choice labels, replay, gentle feedback, optional retry and a calm finish.
- Syllable model-first interaction: a separate practice word (“rabbit”) demonstrates two beats with Spike; the assessed word is then spoken without showing its answer count, followed by one/two/three-dot choices and replay.
- Responsive layout, RTL support, keyboard focus visibility and reduced-motion support.

## Important limitations

- Speech uses the browser/device Web Speech synthesis engine. Voice quality, availability and pronunciation vary by device; this is not approved narration and must not be used to judge final language quality.
- The prototype uses synthesized speech and generic sound controls. It does not contain approved studio recordings. If speech synthesis is unavailable, the listening activity is blocked with a clear explanation rather than pretending the picture-only experience is equivalent.
- Syllable rounds use a simple visual pulse/count choice, not a fully animated beat interaction.
- No microphone, camera, account, cloud, analytics, child profile, progress persistence or game-catalogue registration is used.
- It is isolated from the production app. Do not copy it into the child hub or ship it as released content without review and explicit integration approval.

## Review checklist

1. Test the English and MSA tracks on a phone and tablet.
2. Check whether each picture is immediately recognisable without written labels.
3. Check synthesized voice pronunciation, especially MSA vowels and English rhyme pairs.
4. Check whether the spoken target and spoken options are clear and not too close together.
5. Check the first incorrect response and second-attempt model flow.
6. Review visual scale, touch target size, RTL layout, contrast and screen-reader labels.
7. Replace synthesized speech with approved recordings before any child-facing pilot.
8. Obtain native-language, early-childhood, accessibility and safeguarding review.

**Evidence status:** E0 interaction prototype. No child testing or educator approval.


### Manual test plan

The manual test matrix is maintained at `docs/content-production/CE-U01/CE-G13_manual_test_matrix_v0_1.md`. It is a test plan, not evidence that the checks have been executed.

### Audio integrity note — prototype update

The syllable task now separates demonstration from assessment: Spike demonstrates two beats with the practice word “rabbit”, then the target word (“apple” or “banana”) is spoken without displaying its answer count. The child must count independently before choosing. Text-to-speech speaks whole words only; no fragments are presented as validated syllable recordings. The visual demonstration is illustrative, not phonetic evidence. Native early-literacy review and approved human-recorded audio remain required before release.


**Feedback behavior:** A first non-matching choice receives calm spoken encouragement before the prompt is replayed. A second non-matching choice models the relationship and lets the child continue; there are no penalties, buzzer sounds or endless retries.
