# MontiSprout Dutch Localization and Netherlands Market Readiness v1

**Date:** 2026-12-30  
**Status:** Product-owner direction captured; localization plan proposed.  
**Target locale for first release:** Dutch (Netherlands), `nl-NL`.  
**Potential later locale:** Dutch (Belgium/Flanders), `nl-BE`.

## 1. Product-owner direction

Add Dutch as a supported MontiSprout language. The Netherlands is a potential target market and may also become relevant to the founder's future relocation plans. This is a product and market opportunity to validate, not an assumption that market size alone guarantees demand or commercial success.

Dutch must be a complete language option across the child and parent experience—not a label added to the language selector while important content remains in English.

## 2. Current repository baseline

The current `phase-freemium-catalog-strategy` branch has a language registry in `src/i18nPlatform.js` with Arabic, US English, UK English, French, Slovak, Czech, German and Hungarian. The registry has no Dutch locale.

The current locale metadata includes a speech locale, text direction and legacy-audio mapping. `src/i18n.js` contains UI strings and `src/i18nGameData.js` contains game-specific learning data. The platform dictionary is substantial and includes parent accounts, child profiles, settings, progress, purchases, stories and activities.

The story subscription library is currently described in product documents; a complete production-ready story catalogue and scripts have not yet been verified in the application code. The current UI has story navigation labels, but that is not proof that the promised story library is implemented.

## 3. Locale strategy

### First target: Dutch (Netherlands)

Use `nl-NL` as the first Dutch locale, with:
- display name: Dutch (Netherlands);
- native name: Nederlands (Nederland);
- text direction: left-to-right;
- speech locale: `nl-NL`;
- locale-aware number/date formatting;
- native Dutch parent-facing terminology and child-friendly language.

Do not silently treat Dutch (Belgium) as identical. Consider `nl-BE` as a separate locale after the first Dutch release, with native review for vocabulary, pronunciation, date/number conventions and family-facing wording.

## 4. Required localization coverage

Dutch support must cover all of the following before it is advertised as complete:

1. **Language infrastructure:** registry entry, normalization/legacy mapping, language selector, persistence, profile settings, independent interface/learning/audio language settings and fallback rules.
2. **Application interface:** every key in the UI and platform dictionaries, including onboarding, account flows, parent dashboard, child profiles, settings, progress, purchases, restore, errors, empty states and accessibility labels.
3. **Game learning content:** colours, shapes, numbers, number words, alphabet/letter-sound examples, prompts, item names, categories, game instructions, feedback and level descriptions.
4. **Stories:** titles, complete scripts, caregiver notes, educational takeaways, questions, narration scripts and bedtime/anytime presentation text.
5. **Practical-life activities:** activity names, materials, instructions, safety notes, supervision requirements and parent completion states.
6. **Audio:** native Dutch narration or reviewed Dutch text-to-speech, with correct pronunciation and child-appropriate voice quality. A browser/device voice being available is not equivalent to approved narration.
7. **Parent/legal experience:** terms, privacy notices, consent explanations, subscription scope, renewal/cancellation wording, support content and any required market-specific disclosures.
8. **Quality and accessibility:** line wrapping, text expansion, font rendering, screen readers, captions/transcripts, audio controls and low-end Android device checks.

No locale should silently fall back to English for a core child activity or purchase/privacy flow while being labelled fully supported. If some content is not ready, show an honest availability state.

## 5. Dutch literacy and phonics are language-specific

Do not translate English alphabet examples word-for-word and assume the learning objective remains valid. Dutch letter names, sounds, spelling patterns, digraphs and example words differ from English.

For Dutch learning content:
- have a native early-literacy specialist define the letter/sound progression;
- review examples for common Dutch pronunciation and spelling;
- distinguish letter names from phonemes;
- avoid teaching a misleading one-letter/one-sound rule;
- validate vocabulary frequency and familiarity for children aged 3–6;
- create Dutch-specific alphabet, phonics and word-sequence content where required.

A native translator alone is not sufficient for phonics and early-literacy approval.

## 6. Stories and cultural adaptation

- Translate meaning and storytelling voice, not sentence structure word-for-word.
- Use natural Dutch dialogue, rhythm, humour and read-aloud phrasing.
- Review character names, foods, routines, school references, holidays and household examples for relevance without assuming every Dutch family has the same culture or structure.
- Preserve the suspense, emotional safety and educational takeaway required by the Storytelling Editorial Standard.
- Use native Dutch narrators or professionally reviewed speech output.
- Have a native Dutch editor read every story aloud before approval.

## 7. Dutch market validation

Before committing significant marketing spend:
- interview parents and early-childhood educators in the Netherlands;
- test the Dutch onboarding and first-session experience with native speakers;
- compare parent interest in stories, games and practical-life activities;
- validate willingness to pay for monthly/annual family membership and permanent game packs;
- review relevant competitor offers and app-store positioning;
- estimate Dutch acquisition costs, store fees, VAT, support and content-production costs;
- test discoverability and store listing language with Dutch keywords;
- review applicable EU and Dutch child privacy, consumer, subscription and accessibility requirements with qualified counsel.

Do not infer market demand solely from population size or assume that a Dutch translation alone creates product-market fit.

## 8. Technical implementation sequence

1. Audit every language-dependent code path and locale dictionary.
2. Add `nl-NL` metadata and normalization tests.
3. Add complete Dutch platform UI strings.
4. Add Dutch game data and language-specific literacy content.
5. Add Dutch story and practical-life content schemas and assets.
6. Add audio locale handling and narration QA.
7. Add localization completeness tests that fail on missing keys or unintended English fallback.
8. Test interface, learning and audio language independently across child profiles.
9. Run Android build, automated tests, accessibility checks and native-speaker review.
10. Release behind a controlled feature flag until the full experience passes acceptance.

Do not make irreversible changes to existing language entitlements or purchase records while adding Dutch. The existing per-purchase language-pair model must be reviewed against the newer permanent game-pack and family-membership strategy before any billing code is changed.

## 9. Definition of done

Dutch may be advertised as supported only when:
- [ ] `nl-NL` is available and persists correctly;
- [ ] every required interface key has an approved Dutch translation;
- [ ] all available games have complete Dutch learning data;
- [ ] age-specific Dutch phonics/literacy content is educator-reviewed;
- [ ] published stories and practical-life activities are fully localized;
- [ ] narration/audio behaviour is tested and accurately described;
- [ ] parent, privacy, purchase and subscription flows are localized;
- [ ] missing-key and fallback tests pass;
- [ ] native Dutch reviewers approve child and parent language;
- [ ] Android UI, accessibility and device QA pass.

**Implementation status:** plan only. This document does not add Dutch to the app's runtime language registry or claim that Dutch is currently available.
