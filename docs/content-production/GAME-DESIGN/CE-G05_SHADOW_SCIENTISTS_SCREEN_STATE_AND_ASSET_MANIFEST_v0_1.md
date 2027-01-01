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
| SH-S03 — Prediction | Invite a supported prediction | Scene reset to initial position; two large silhouette outcomes (larger / smaller) plus a separate neutral “Not sure” control | Choose larger, smaller or “Not sure”; replay remains available | One response is held temporarily; “Not sure” is neutral and not scored |
| SH-S04 — Observe and compare | Reveal the physical result without judging the child | Same geometry and movement as SH-S02; observed shadow becomes larger | Watch; replay; continue | Reveal completes |
| SH-S05A — Transfer demonstration | Introduce the second object without changing the physical model | Ball replaces watering can; same light, surface, lane and two positions | Watch or replay the ball demonstration | Demonstration completes |
| SH-S05B — Transfer prediction | Invite a second, unscored prediction | Ball at the same initial position; larger / smaller choices plus separate “Not sure” | Choose a prediction, choose “Not sure”, or replay | One response is recorded for this round; “Not sure” is neutral |
| SH-S05C — Transfer reveal | Show the observed result with the ball | Same geometry; ball moves closer to light and its shadow grows | Watch, replay, then continue | Reveal completes; no mastery claim |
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
- Use the reviewed prompt from the interaction specification: “What might happen to the shadow when the can moves closer to the light?”
- Reset to the exact initial geometry used in the demonstration.
- Present two large choices: **larger shadow** and **smaller shadow**.
- Show **Not sure** as a separate neutral text control, not as a third scored answer. This is part of the baseline interaction, not an optional asset.
- Do not use colour as the only distinguishing cue.
- Either prediction proceeds to observation; “Not sure” proceeds without storing a scored prediction.
- Either prediction proceeds to the observation; neither is treated as failure.

### SH-S04 — Observe and compare
- Repeat the same movement and geometry shown in SH-S02.
- Feedback describes the event, not the child's ability.
- Avoid “wrong”, red crosses, sad faces, negative sounds or forced retry.
- The child may continue without repeating the prediction.

### SH-S05A — Transfer demonstration
- Replace the watering can with a ball silhouette.
- Keep the same light, surface, lane and two stable positions.
- Demonstrate the ball moving closer to the light and its shadow growing.
- Allow replay; do not ask for a prediction during the demonstration.

### SH-S05B — Transfer prediction
- Return the ball to the exact initial position used in its demonstration.
- Present two large visual choices: **larger shadow** and **smaller shadow**.
- Include **Not sure** as a separate neutral continuation control, consistent with the CE-G05 handoff and interaction specification.
- A prediction is stored only for this temporary round; “Not sure” is not a scored response.
- Replay remains available.

### SH-S05C — Transfer reveal
- Repeat the same ball movement and geometry shown in SH-S05A.
- Describe the observed change neutrally, without a mastery label or penalty.
- A single response must not unlock/lock content or label mastery.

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
| CE05-CHO-02 | Neutral response control | “Not sure” | Baseline control, separate from the two visual answer cards; no score or penalty; proceeds to observation |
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
| Prediction selected | SH-S03 | SH-S04 | Store one temporary response for the round; “Not sure” stores no scored prediction |
| Reveal completes | SH-S04 | SH-S05A | Keep the same physics parameters |
| Transfer demonstration completes | SH-S05A | SH-S05B | Reset the ball to the authored initial position |
| Transfer prediction selected | SH-S05B | SH-S05C | Store one temporary response; “Not sure” remains neutral |
| Transfer reveal completes | SH-S05C | SH-S06 | Offer a natural stopping point |
| Explore again | SH-S06 | SH-S01 | Reset temporary round state safely |
| App interrupted | Any active state | Paused | Resume at the last safe screen boundary. If interruption occurs during a movement animation, restart that animation from its authored start; if it occurs after a prediction but before reveal, retain the temporary response and resume at the reveal. Do not write child-level response data to persistent storage. |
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
- [ ] The “Not sure” control is present as a neutral, non-scored choice in both prediction rounds.
- [ ] The first prototype uses large fixed tap choices (larger / smaller / Not sure); the slider alternative is not included in the same prototype or child session.
- [ ] No child analytics, timers, scores or punitive mechanics are introduced.
- [ ] Asset list and screen-state table match the existing CE-G05 handoff and interaction specification.

## 9. Prototype interaction variant

The first low-fidelity prototype should use the recommended **large fixed tap choices**: larger, smaller and a separate neutral “Not sure” control. Do not include the slider variant in the same prototype or child session. The slider may be considered later as a separate comparative prototype only if the fixed-tap interaction reveals a genuine usability issue.

## 10. Review boundary and next step

This is a screen-state and asset-list specification, not a visual design, clickable prototype or implementation. The next step is a design review of this document against the CE-G05 production handoff and specialist-reviewed content. Only after that review should a separate low-fidelity clickable prototype be prepared. No runtime catalogue, game ID, database, Firebase, artwork, recording or release changes are authorised here.
