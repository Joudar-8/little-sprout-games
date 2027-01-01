# LS-G07 — Interaction audit (PT-06, revision 0.2)

**Scope:** Source-level review after product-owner feedback. Not a browser/device/child validation report.

| Check | Expected behaviour |
|---|---|
| Naming and visual metaphor | One title: Pattern Garden / حديقة الأنماط. No train/carriage language. |
| Duplicate heading | No repeated title card or secondary “watch” title. |
| Core pattern | Every round remains visible ABAB with one missing fifth item; this preserves the age 3–4 objective. |
| Picture variation | Three distinct pair families across rounds; each round also has alternative pairs through Change pictures. |
| Change control | Cycles the A/B picture pair without changing the AB rule or answer logic. |
| Instructions | Spoken prompt tells the child to look, listen and tap what comes next. |
| Incorrect answer | Spoken gentle prompt; no advancement and no reading requirement. |
| Correct answer | Spoken praise and locally generated applause; automatic transition after speech ends. |
| Next button | No manual “next pattern” button after a correct answer. |
| Language | English and MSA Arabic prompts; speech requests en-US/ar-SA. |
| Reduced motion | No required animation; CSS respects reduced-motion preference. |
| External dependencies | No external assets, libraries, network requests or storage. |
| Data and safety | No timer, score, streak, ranking, analytics, child data or persistence. |

## Important limitations
- Browser SpeechSynthesis voice availability and Arabic pronunciation vary by device; final recorded audio and native-speaker pronunciation QA remain necessary.
- No browser rendering or physical-phone test was performed.
- No child/caregiver study, screen-reader audit or educator observation was performed.
- Emoji are temporary symbols, not final approved artwork.
- A/B is intentionally repeated across rounds because this is the Little Sprout prerequisite skill. Picture pairs vary to support transfer; AAB/ABB and hidden-rule inference remain in later games.

## Decision
The revised source is ready for another owner review as an isolated prototype only. No runtime, catalogue, production, Firebase, artwork commissioning, release or master-branch changes are included.
