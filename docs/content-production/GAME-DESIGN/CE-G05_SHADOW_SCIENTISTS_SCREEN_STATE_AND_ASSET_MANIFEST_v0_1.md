# CE-G05 Shadow Scientists — Screen-State and Asset Manifest (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Status:** E1 screen-design specification for review; not a clickable prototype, artwork brief approval, implementation ticket or release asset package.  
**Launch identity:** CE-G05 Shadow Scientists (Curious Explorer, ages 4–5).  
**Working design name:** Gentle Shadow Garden.  
**Traceability:** Earlier prototype notes used LS-C01 and LS_SH_* round keys. Those are historical draft labels only; they do not change the approved launch game ID or age band.  
**Owner decisions:** PO-02 mapping to CE-G05 approved 2027-01-01. Specialist review of all subject areas, including science and language, is owner-confirmed as completed.

## 1. Purpose and design boundary

This document consolidates the screen states and asset requirements for the first representative science-prediction interaction in the 30-game launch catalogue.

**Primary learning objective:** Predict and observe how a projected shadow changes in size when one object moves closer to a fixed light source while the projection surface remains fixed.

**Fixed physical model:**
- The light source and projection surface do not move.
- The object remains between the light source and the surface.
- Moving the object closer to the light source makes its projected shadow larger.
- Moving the object closer to the projection surface makes its projected shadow smaller.
- The object, light and surface positions must be geometrically coherent in every state.

**Out of scope:** Multiple lights, changing object orientation, moving the projection surface, transparent objects, free 2D movement, formal optics, real-world lamp experiments, scores, timers, streaks and child-level behavioural analytics.

## 2. Screen-state inventory

| State | Purpose | Required visible content | Child action | Exit condition |
|---|---|---|---|---|
| SH-S01 — Welcome | Establish the scene and vocabulary | Fixed lantern/light, one watering can, fixed projection surface and visible shadow | Start or replay prompt | Child starts demonstration or exits |
| SH-S02 — Guided observation | Teach the causal relationship before prediction | Same scene; two stable object positions; shadow grows as object approaches light | Watch; optionally replay; continue | Demonstration completes |
| SH-S03 — Prediction | Invite a supported prediction | Scene reset to initial position; two large silhouette outcomes: larger / smaller | Choose either outcome or replay | First valid choice is stored for this round |
| SH-S04 — Observe and compare | Reveal the physical result without judging the child | Same geometry and movement as SH-S02; observed shadow becomes larger | Watch; replay; continue | Reveal completes |
| SH-S05 — Transfer | Check whether the relationship is noticed with a second familiar object | Ball replaces watering can; light and surface remain fixed | Watch a short demonstration, predict, observe | Transfer round completes; no mastery claim |
| SH-S06 — Finish | Provide a natural stopping point | Calm completion illustration and short recap | Finish for now or explore again | Exit safely or restart |

### 2.1 Global system states

| System state | Trigger | Required behaviour |
|---|---|---|
| Loading | Entering the game or loading a scene asset | Show a calm static placeholder; prevent duplicate taps; provide a recoverable retry if loading fails |
| Paused | App backgrounded, interrupted or session paused | Preserve the last safe screen boundary; do not resume mid-animation |
| Reduced motion | Accessibility preference enabled | Replace movement with two static, clearly labelled scene states and a before/after comparison |
| Audio muted/unavailable | Device mute or audio asset failure | Preserve the full visual task; show replay controls only when audio is available |
| Asset failure | Required shadow geometry or object asset unavailable | Do not render a contradictory shadow; offer retry or a reviewed static comparison |
| Exit requested | Caregiver exit or session boundary | Save only the completed task unit if persistence is later approved; never discard a completed unit |

## 3. Screen behaviour and interaction rules

### SH-S01 — Welcome
- Establish the lantern, object and surface as separate, stationary elements.
- The shadow is visible and aligned with the object.
- Use one short instruction. Do not introduce prediction choices here.
- The caregiver exit remains visually separate from the child task.

### SH-S02 — Guided observation
- Move the watering can between two stable positions on a single lane.
- Move only the object. The lantern and surface remain fixed.
- The shadow grows as the object approaches the light.
- Pause at the result so the child can inspect it.
- Replay must reproduce the same starting and ending states.

### SH-S03 — Prediction
- Reset to the exact initial geometry used in the demonstration.
- Present two large choices: **larger shadow** and **smaller shadow**.
- If included, show **Not sure** as a separate neutral text control, not as a third scored answer.
- Do not use colour as the only distinguishing cue.
- “Not sure” may be offered as a non-scored continuation choice if supported by the final content design.
- Either prediction proceeds to the observation; neither is treated as failure.

### SH-S04 — Observe and compare
- Repeat the same movement and geometry shown in SH-S02.
- Feedback describes the event, not the child's ability.
- Avoid “wrong”, red crosses, sad faces, negative sounds or forced retry.
- The child may continue without repeating the prediction.

### SH-S05 — Transfer
- Replace the watering can with a ball silhouette.
- Keep the same light, surface, lane and two stable positions.
- Treat the response as a transfer opportunity, not a scored assessment.
- A single answer must not unlock/lock content or label mastery.

### SH-S06 — Finish
- Recap the observation in one short sentence.
- Offer “Finish for now” and “Explore again”.
- No stars, coins, reward chests, streaks or pressure to repeat.

## 4. Asset manifest

| Asset ID | Asset | Required variants/states | Production requirements |
|---|---|---|---|
| CE05-ENV-01 | Background / projection environment | Welcome, demonstration, prediction, reveal, transfer | Quiet, uncluttered; consistent composition and fixed projection plane |
| CE05-LGT-01 | Lantern / light source | Static across all gameplay states | Clearly identifiable; never animated or repositioned |
| CE05-SRF-01 | Projection surface | Static across all gameplay states | Clear boundary and consistent perspective |
| CE05-OBJ-01 | Watering can | Initial and near-light positions | Familiar, age-appropriate silhouette; remains between light and surface |
| CE05-OBJ-02 | Ball | Initial and near-light positions | Simple, high-contrast silhouette; same spatial lane as watering can |
| CE05-SHD-01 | Watering-can shadow | Initial and enlarged states | Correct silhouette alignment and physically coherent size change |
| CE05-SHD-02 | Ball shadow | Initial and enlarged states | Correct silhouette alignment; same size relationship as first object |
| CE05-LNE-01 | Movement lane / position markers | Two stable positions | Non-colour-only distinction; avoid implying a second variable |
| CE05-CHO-01 | Prediction choice illustrations | Larger / smaller | Distinguishable by silhouette and size, not colour alone; equal visual weight |
| CE05-CHO-02 | Optional neutral response control | “Not sure” | Separate from the two visual answer cards; no score or penalty; proceeds to observation |
| CE05-UI-01 | Primary and secondary controls | Start, replay, continue, finish, explore again | Large touch targets, clear labels/icons, stable placement |
| CE05-UI-02 | Caregiver exit control | Persistent protected placement | Separate from child response area |
| CE05-AUD-01 | Narration and prompt audio | EN-US, EN-GB and MSA as applicable | Native-speaker recording after script lock; clear child-directed delivery; replayable |
| CE05-AUD-02 | UI sound cues | Optional, non-punitive | No alarming, failure or reward sounds; respect mute settings |
| CE05-ACC-01 | Reduced-motion/static comparison assets | Before and after scene states | Must communicate the same cause/effect without animation |
| CE05-ACC-02 | Non-colour cues | Position markers, silhouette outlines and labels | Preserve comprehension for colour-vision differences and grayscale displays |

**Asset rule:** No generated or commissioned asset may alter the physical model. The same geometry must be used in the teaching, prediction and reveal states.

## 5. Layout and accessibility requirements

- Design for small Android phone widths first; keep the scene readable without horizontal scrolling.
- Preserve the logical sequence and controls in LTR English and RTL Arabic. Do not mirror the physical light-object-surface relationship if doing so would make the scene inconsistent.
- Keep the lantern, object, shadow and projection surface visually separable.
- Use large touch targets with generous spacing; ignore duplicate taps during transitions.
- Never rely on colour alone to distinguish answer choices or positions.
- Reduced-motion mode must provide static before/after states with equivalent meaning.
- Audio is optional for access to the task; prompts must also be visible.
- Replay controls must be reachable and must not reset the child's progress unexpectedly.
- No forced verbal response, reading prerequisite or countdown.

## 6. Content and localization controls

- EN-US, EN-GB and MSA scripts must preserve the same scientific meaning while remaining natural for children in each language.
- Use consistent child-facing concepts for “closer to the light”, “larger shadow” and “smaller shadow”.
- Do not alternate between shadow length and shadow size as if they were identical measures. The primary concept in this game is **size**.
- Arabic must remain natural MSA and right-to-left; do not translate English sound or wordplay mechanics into Arabic.
- Specialist review of the subject areas is owner-confirmed as completed. Any remaining reviewer corrections must be reflected in the controlled content files before content lock.
- Final audio recording and pronunciation playback checks remain separate from text review.

## 7. State transitions and recovery

| Event | From | To | Required safeguard |
|---|---|---|---|
| Start | SH-S01 | SH-S02 | Start only once; prevent duplicate transitions |
| Demonstration completes | SH-S02 | SH-S03 | Store no mastery inference |
| Replay | SH-S02 / SH-S03 / SH-S04 | Same state | Restore deterministic starting geometry |
| Prediction selected | SH-S03 | SH-S04 | Store one response for the round; no score or penalty |
| Reveal completes | SH-S04 | SH-S05 | Keep the same physics parameters |
| Transfer completes | SH-S05 | SH-S06 | Offer a natural stopping point |
| Explore again | SH-S06 | SH-S01 | Reset temporary round state safely |
| App interrupted | Any active state | Paused | Resume at the last safe boundary |
| Asset/animation failure | Active state | Recoverable fallback | Never display physically contradictory geometry |

## 8. Acceptance checklist for design review

- [ ] The scene follows the fixed-light/fixed-surface physical model in every state.
- [ ] Only object distance changes during the core demonstration.
- [ ] Shadow size, not colour or darkness, is the main observed change.
- [ ] Prediction choices are clear without colour.
- [ ] Both choices receive neutral, explanatory feedback.
- [ ] Replay and interruption recovery are deterministic.
- [ ] Reduced-motion and muted modes preserve the task's meaning.
- [ ] LTR and RTL layouts preserve the physical scene and logical controls.
- [ ] The second object is a genuine transfer example, not a trick question.
- [ ] No child analytics, timers, scores or punitive mechanics are introduced.
- [ ] Asset list and screen-state table match the existing CE-G05 handoff and interaction specification.

## 9. Review boundary and next step

This is a screen-state and asset-list specification, not a visual design, clickable prototype or implementation. The next step is a design review of this document against the CE-G05 production handoff and specialist-reviewed content. Only after that review should a separate low-fidelity clickable prototype be prepared. No runtime catalogue, game ID, database, Firebase, artwork, recording or release changes are authorised here.
