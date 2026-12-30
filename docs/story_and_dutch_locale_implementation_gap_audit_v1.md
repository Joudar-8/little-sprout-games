# MontiSprout — Story and Dutch Locale Implementation Gap Audit v1

**Date:** 2026-12-30  
**Branch reviewed:** `phase-freemium-catalog-strategy`  
**Scope:** Read-only inspection of current story and localization implementation. No runtime code changed in this audit.

## 1. Verified current state

### Stories

- The application imports `STORIES`, `getStoryTitle` and `getStoryPageText` from `src/stories.js`.
- The current `src/stories.js` contains two stories: `story_little_seed` (ageLevel 1) and `story_kind_fox` (ageLevel 2).
- Each existing story has only three short illustrated text pages. These are brief story snippets, not yet comparable to the new editorial target for engaging, suspenseful, satisfying stories.
- No current story in that file is assigned to ageLevel 3.
- Story text and titles are currently represented in eight locales: `en-US`, `en-GB`, `fr-FR`, `sk-SK`, `cs-CZ`, `de-DE`, `hu-HU` and `ar`.
- `getStoryPageText` and `getStoryTitle` fall back to English when a locale is missing. This is a technical fallback, not proof that the content is properly localized.
- `src/main.js` contains the story reader and uses the selected learning language for displayed text and the selected audio language for narration text.

### Language infrastructure

- `src/i18nPlatform.js` defines the language registry, locale normalization, platform strings and locale metadata.
- The current registry includes Arabic, US English, UK English, French, Slovak, Czech, German and Hungarian.
- Dutch `nl-NL` is not present in the registry or legacy normalization map.
- `src/i18n.js` contains UI strings and parent/legal/welcome-road dictionaries in addition to imports from the platform and game-data modules.
- `src/i18nGameData.js` contains language-dependent game learning content.
- `src/main.js` and `src/parentDashboard.js` populate language selectors from `LANGUAGES`; therefore a registry entry alone would expose Dutch in selectors but would not translate the dictionaries or learning data.

## 2. Important risks

1. Adding `nl-NL` to `LANGUAGES` alone would cause untranslated dictionary keys to fall back to English. That must not be marketed as full Dutch support.
2. Adding a Dutch title but leaving story pages in English would create a misleading language experience.
3. Translating English alphabet content literally would not establish a valid Dutch early-literacy sequence.
4. Adding story drafts directly to `STORIES` before their translations are ready would silently expose English through the current fallback functions.
5. The existing per-game language entitlement logic and the proposed family subscription / permanent pack model need a compatibility review before billing or entitlement code is changed.

## 3. Safe implementation order

### Story content
1. Approve the editorial standard and pilot scripts.
2. Revise or replace the two current short stories; do not retain them solely to preserve count.
3. Add a third age-band story and ensure every story has a deliberate age assignment.
4. Decide story content schema fields: stable ID, age band, page/scene text, title, objective, takeaway, caregiver prompt, duration, bedtime/anytime metadata, localization status and narration assets.
5. Implement explicit locale availability rather than silently treating English fallback as localized content.
6. Only publish a story in a locale after all required text and audio fields pass completeness checks.

### Dutch locale
1. Audit every dictionary key and every locale-dependent content path.
2. Build a complete `nl-NL` translation set for platform UI, child UI, parent/legal, welcome-road and game content.
3. Develop Dutch-specific phonics and early-literacy data with a native specialist; do not translate English alphabet examples literally.
4. Translate/adapt story scripts and practical-life activities with native editorial review.
5. Add speech locale and test the actual device/browser voice availability; do not promise professional narration where only system TTS exists.
6. Add tests that fail on missing Dutch keys, untranslated fallback in core flows and missing locale-specific story pages.
7. Test independent interface, learning and audio language preferences on Android.

## 4. Acceptance gates

Dutch is not production-ready until:
- every required dictionary and game-content key has an approved Dutch value;
- story titles and every page are available in Dutch for all stories advertised in that locale;
- Dutch phonics content has specialist review;
- parent/legal/purchase flows are translated and reviewed;
- narration and accessibility behaviour is tested;
- automated completeness tests and Android QA pass.

Stories are not production-ready until:
- all age bands have reviewed content;
- every story satisfies the editorial rubric;
- the plot contains genuine curiosity and satisfying resolution;
- the learning objective is demonstrated naturally;
- read-aloud, safety, inclusion and accessibility reviews pass.

## 5. Explicit non-claims

This audit does not claim that Dutch is implemented, that the two existing stories meet the new editorial standard, that the three pilot scripts are child-tested, or that any new story is currently available in the application. No runtime code, billing, entitlements, Firebase configuration or production resources were changed.
