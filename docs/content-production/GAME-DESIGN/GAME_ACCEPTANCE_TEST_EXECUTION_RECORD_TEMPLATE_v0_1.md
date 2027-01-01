# MontiSprout — Game Acceptance Test Execution Record Template (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Status:** E0 — reusable QA record template; no test execution is implied.  
**Use:** Duplicate one record per test run/build. Keep the original template unchanged.

---

## 1. Run identification

| Field | Value |
|---|---|
| Game ID / title | [e.g. LS-G01 — Sound Garden] |
| Test run ID | [unique run identifier] |
| App build / commit | [exact build or commit] |
| Test date | [YYYY-MM-DD] |
| Tester / reviewer role | [QA / educator / native-language reviewer / accessibility reviewer] |
| Device model | [exact device] |
| Android version | [version] |
| Screen / viewport | [resolution and logical viewport] |
| Display scaling / font size | [settings] |
| Language / locale | [e.g. en-US / ar] |
| Direction | [LTR / RTL] |
| Audio mode | [on / muted / unavailable] |
| Motion setting | [standard / reduced] |
| Network condition | [online / offline / limited] |

## 2. Test case result log

Use one row per test case. Attach screenshots/video only where appropriate and privacy-safe. Never capture identifiable child data.

| Test case ID | Setup / content item | Expected result | Observed result | Status | Issue ID / severity | Evidence reference |
|---|---|---|---|---|---|---|
| [ID] | [state and item] | [observable result] | [what happened] | [Pass / Fail / Blocked / N/A] | [ID / severity] | [file or ticket reference] |
| [ID] | [state and item] | [observable result] | [what happened] | [Pass / Fail / Blocked / N/A] | [ID / severity] | [file or ticket reference] |
| [ID] | [state and item] | [observable result] | [what happened] | [Pass / Fail / Blocked / N/A] | [ID / severity] | [file or ticket reference] |

## 3. Shared suite checklist

- [ ] Primary learning action is observable and matches the approved specification.
- [ ] Demonstration/support path works.
- [ ] Transfer test changes context, arrangement or answer position without changing the target concept.
- [ ] All valid answers are accepted; ambiguous items are handled as specified.
- [ ] No speed, streak, ranking or punitive failure mechanic appears.
- [ ] Repeated taps and rapid input do not create duplicate actions or unintended completion.
- [ ] No-response, invalid-action, retry and undo states are recoverable where applicable.
- [ ] Pause/resume, backgrounding, interruption and exit/re-entry preserve the active task/checkpoint.
- [ ] Audio replay/mute/load-failure recovery works where audio is used.
- [ ] Reduced-motion mode preserves the learning information.
- [ ] Colour is not the sole carrier of essential information.
- [ ] Tap alternative/large targets are available where required.
- [ ] LTR and RTL layouts preserve task meaning and logical reading order.
- [ ] Arabic shaping/diacritics/punctuation are correct where Arabic is supported.
- [ ] Small-screen layout has no clipped essential content or unintended horizontal scrolling.
- [ ] Caregiver timer returns only at the specified checkpoint and preserves progress.

## 4. Content and specialist sign-offs

| Review area | Reviewer / role | Evidence or approval reference | Status |
|---|---|---|---|
| Learning objective / age fit | [educator] | [reference] | [Open / Approved / Changes required] |
| Subject accuracy | [science/math/nature/SEL reviewer] | [reference] | [Open / Approved / Changes required / N/A] |
| English content/audio | [native children's-language reviewer] | [reference] | [Open / Approved / Changes required / N/A] |
| Arabic content/audio | [Arabic early-literacy/native reviewer] | [reference] | [Open / Approved / Changes required / N/A] |
| Accessibility | [reviewer] | [reference] | [Open / Approved / Changes required] |
| Safety/localization | [reviewer] | [reference] | [Open / Approved / Changes required] |

A sign-off applies only to the exact content/build reviewed. A later change to copy, audio, artwork, game logic or localization may require regression review.

## 5. Defect and retest record

| Issue ID | Severity | Reproduction steps | Expected | Actual | Fix build | Retest result |
|---|---|---|---|---|---|---|
| [ID] | [Critical / High / Medium / Low] | [steps] | [expected] | [actual] | [commit/build] | [Open / Pass / Fail] |

## 6. Run conclusion

**Run status:** [Not started / In progress / Passed with accepted limitations / Failed / Blocked]

**Blocking issues:** [list IDs or “None identified in this run”]

**Known limitations:** [list]

**Reviewer conclusion:** [brief evidence-based statement]

**Approval scope:** [exact game ID, build, locale and device coverage]

**Important:** A single successful run on one device or language does not establish full programme readiness. Mark the game as passed only when all required test cases and specialist gates for the stated scope have been completed and reviewed.
