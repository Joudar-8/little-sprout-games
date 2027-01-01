# MontiSprout — 30-Game Package Editorial Audit (v0.1)

**Audited document:** `MONTISPROUT_30_GAME_BILINGUAL_MASTER_REVIEW_PACKAGE_v0_2.md`  
**Audited branch:** `content-production-ce-u01-v0-1`  
**Audited blob SHA:** `681fa11097317b6cb5786120c413b1d7e513b4ec`  
**Audit status:** Internal editorial/structural desk audit; not an educator, clinical, language-specialist or child-testing review.  
**Scope preserved:** 30 launch games (10 per level); 15 reserve concepts remain outside launch.

---

## 1. Executive assessment

The v0.2 package is a substantial and coherent first-pass design. It has a clear learning philosophy, distinct age-band intentions, meaningful play loops, bilingual draft strings, safety boundaries and an honest approval boundary. It is suitable for product-owner review as an E0 proposal.

It is **not yet ready to be frozen for production**. The principal remaining risks are not the total number of games; they are the precision of a few learning progressions, the specificity of the Arabic literacy track, and the conversion of broad validation statements into testable acceptance criteria.

This audit does not change the launch list, game IDs, catalogue, runtime, database, Firebase, entitlements or production data. It records proposed refinements for review.

## 2. Findings requiring attention before production design

### Finding A — CE-G09 currently combines too many phonological skills

**Evidence in v0.2:** CE-G09 includes rhyme, syllable segmentation and optional initial-sound noticing in one game. The stated primary objective therefore risks becoming three objectives rather than one.

**Why it matters:** Rhyme recognition, syllable awareness and initial-phoneme awareness are related but distinct skills. If all are introduced as equivalent tasks, the game may become a collection of unrelated mini-exercises and the learning evidence will be hard to interpret.

**Recommendation:**
- Keep CE-G09 as one coherent language-sound game, but define a clear sequence of stages: (1) listen for and notice rhyme, (2) notice spoken word parts/syllables with modelling, and (3) offer initial-sound noticing only as an optional, language-reviewed extension.
- State one primary objective for the game. Treat the other skills as sequenced supporting opportunities, not co-equal objectives.
- Do not use a fixed mastery threshold or require every child to complete every stage.
- Keep the EN and AR content banks independent.

**Priority:** High.  
**Decision required:** Approve the CE-G09 redesign in principle, subject to educator and language review.

### Finding B — The Arabic literacy pathway is described, but not yet designed

**Evidence in v0.2:** Arabic examples for CE-G09 are explicitly pending specialist authorship. LB-G01 and LB-G09 describe the need for a separate Arabic scope but do not yet define the sequence, example words, letter-form policy or progression of short vowels/diacritics.

**Why it matters:** A statement that Arabic will be handled separately is the correct principle, but it is not yet a production specification. The Arabic experience cannot safely inherit English sound-letter assumptions or word banks.

**Recommendation:**
- Before Arabic assets are commissioned, create a separate Arabic literacy scope approved by an Arabic early-literacy specialist.
- Specify which spoken variety is used for audio (MSA, a carefully defined bridge, or another reviewed choice); do not assume written MSA automatically matches a child's home speech.
- Define letter-form presentation, positional forms, short-vowel/diacritic policy, hamza, shadda and long-vowel introduction.
- Create Arabic-native rhyme, syllable and word banks with phonological justification.
- Have an Arabic children's-language editor review every child-facing line, including gendered forms and audio scripts.

**Priority:** Critical for an Arabic launch; not a reason to block unrelated English prototype work.

### Finding C — The 4–5 geometry bridge is thinner than the other core progressions

**Evidence in v0.2:** LS-G02 introduces basic 2D shapes and LS-G11 fit/orientation. The CE-level map primarily lists sorting/classification and informal measurement. LB-G04 later expects spatial layout under constraints, while LB-G05 introduces equal visual partitioning.

**Why it matters:** A child may move from recognising shapes to solving a constrained layout task without enough intermediate practice in describing shape properties, composing shapes, orientation or spatial relationships.

**Recommendation:**
- Do not relabel CE-G03 measurement as geometry; its primary objective should remain equal informal-unit measurement.
- Review CE-G01's content bank to ensure that shape classification includes meaningful properties (for example, corners/curved edges and same-shape/different-orientation examples), not merely sorting by colour or object category.
- Add a small, explicit geometry progression map covering shape properties, spatial language, orientation, composition and simple partitioning across LS, CE and LB.
- If the educator review still identifies a material gap, consider a reserve geometry concept for the first post-launch update. Do not add an eleventh launch game to any level.

**Priority:** High.

### Finding D — Colour learning is currently a short exposure, not a fully mapped progression

**Evidence in v0.2:** LS-G05 focuses on matching familiar colours; CE-G13 explores a simplified pigment-mixing model; later levels use colour mainly as a secondary attribute.

**Why it matters:** Matching colours and observing a pigment mixture are different learning experiences. The latter does not automatically deepen colour discrimination, relationships or understanding of light versus pigment.

**Recommendation:**
- Keep CE-G13 explicitly about a simplified pigment model, not general colour theory.
- Map which colour concepts are intentionally in scope at launch and which are not.
- Do not add colour tasks merely to claim curriculum coverage.
- Use evidence from educator review and formative use to decide whether a later colour-relationships/light-and-pigment concept is justified.

**Priority:** Medium; suitable for a documented post-launch review unless a launch-market curriculum review finds a serious gap.

### Finding E — LB-G01 and LB-G09 need a sharper boundary

**Evidence in v0.2:** Both games use taught sound/letter units and familiar words. LB-G01 introduces grapheme-sound relationships; LB-G09 constructs words from those units.

**Why it matters:** Without strict separation, the two games could become near-duplicates with different screens.

**Recommendation:**
- LB-G01 owns recognition and mapping: hear a taught sound, identify its written representation, and find it in a new familiar word.
- LB-G09 owns construction and blending: select/arrange already-taught units to build a meaningful word, blend/listen, and connect it to meaning.
- LB-G09 must never introduce an untaught grapheme as a surprise requirement.
- Keep the same language-specific scope and prerequisite map across both games.

**Priority:** High.

### Finding F — Validation requirements are not yet measurable enough

**Evidence in v0.2:** Many validation notes use terms such as “clear,” “gradual,” “unambiguous,” “accessible,” “physically coherent” and “native review” without defining a test case or pass condition.

**Why it matters:** Production teams cannot consistently decide whether a build passes if the criteria remain purely descriptive.

**Recommendation:** Add a per-game acceptance matrix before implementation. At minimum, each game should specify:
1. One primary skill and the observable child action that demonstrates it.
2. A small set of desk-test cases, including a transfer example with changed object position or context.
3. Acceptable alternative responses and support prompts.
4. What happens after an incorrect selection, interruption, pause, resume or exit.
5. Audio replay, muted/visual-equivalent and reduced-motion behaviour where relevant.
6. Small-screen, LTR/RTL and text-expansion checks.
7. A clear pass/fail condition for content correctness and accessibility checks.

Avoid imposing a universal percentage threshold for children; formative observations should be interpreted by qualified reviewers and not used to label individual children.

**Priority:** Critical before production sign-off.

## 3. Additional observations

### Strong areas to preserve
- The 30-game launch boundary is explicit and consistently protected.
- The package avoids speed pressure, streaks, leaderboards, forced speech and punitive feedback.
- Number progression is comparatively clear: concrete 1–5 counting, quantities to 10 with numeral links, then part-whole reasoning.
- The package distinguishes LS-G15 shadow matching from CE-G05 prediction and controlled comparison.
- It recognises that a story, a screen game and a real-life activity should make different contributions.
- It acknowledges local recycling rules, family routines and adult responsibility in daily-life activities.
- It does not claim educator approval, native-language approval, child testing or production readiness.

### Items to make explicit in the next revision
- **Shape and spatial language:** include a short shared vocabulary/progression map (inside/outside, beside/between, turn/rotate, fit, same shape/different orientation) and identify where each is taught.
- **Early writing/fine-motor expectations:** make clear that tracing or precise dragging is not required for literacy evidence. Selection, pointing and arranging large tokens should remain valid.
- **Arabic child address:** replace avoidable masculine-default lines with natural neutral constructions where possible; where grammar requires gender, define a consistent localization policy rather than leaving each line to ad hoc review.
- **English locale scope:** define how examples are validated for en-US and en-GB, especially phonics and pronunciation. Do not assume one word bank serves both without review.
- **Accessibility evidence:** convert “no colour-only clues” into concrete redundant cues (shape, texture/pattern, position, icon or spoken label); do not rely on written labels for pre-readers.
- **Progression flexibility:** specify that the app offers support and revisiting without treating age band or one game score as proof of mastery.
- **Market localization:** EN and MSA are the current manuscript languages only. German, Dutch, Slovak, Czech, French and Hungarian need their own language-specific examples and review; translation alone is insufficient for literacy and sound games.

## 4. Recommended order of work

1. Product owner reviews the v0.2 package and decides the six explicit decisions already listed in its Section 9.
2. Revise CE-G09's objective hierarchy and the Arabic literacy scope before locking literacy content.
3. Add the geometry progression map and sharpen the LB-G01/LB-G09 boundary.
4. Create measurable acceptance matrices for the 30 games.
5. Obtain early-childhood educator and relevant subject-specialist review.
6. Only then select the first prototypes and prepare their screen-by-screen production specifications.
7. Keep artwork commissioning, audio recording, implementation and catalogue changes behind their separate approval gates.

## 5. Decision boundary

This audit is a set of recommendations, not automatic approval to change the launch catalogue. The owner must approve any game redesign or reserve-game prioritisation. No code, app catalogue, runtime, database, Firebase, Play Store or production data has been changed.

**Audit conclusion:** Keep the 30-game scope. Improve the precision of the learning bridges and the testability of the specifications before production. The best next move is not to add more games; it is to make the existing 30 defensible, distinct and verifiable.


## Subsequent owner decisions and review-status clarification — 1 January 2027

This audit remains a historical internal desk review of the earlier v0.2 package. Its findings and recommendations should not be read as a statement that subject-area specialist review is still pending. The product owner subsequently confirmed that all subject areas in the MontiSprout content files, including Arabic language, science and geometry/spatial topics, have been reviewed by specialists.

The following decisions also supersede parts of the original recommended work sequence:
- **CE-G09:** PO-01 approved the staged scope: rhyme as the initial core task, syllable awareness as a separate supported stage, and initial-sound noticing as an optional language-specific extension.
- **Launch scope:** the owner-approved launch set remains 30 games, 10 per level; no extra launch game is added by this audit.
- **Prototype mapping:** PO-02 to PO-05 are recorded as approved in the owner decision brief and cross-level review.
- **Arabic pathway:** specialist review is owner-confirmed complete; preserve the independently authored Arabic pathway and reviewer corrections. Final audio and device validation remain separate.

The audit's structural observations may still be useful, but they must be reconciled against the current controlled handoffs and decision records before being treated as open work. This addendum does not claim child testing, accessibility/device validation, implementation approval or release approval.
