# Game redesign specification — #21 Traffic Light Bus

**Product:** MontiSprout  
**Status:** design proposal; requires early-years educator and road-safety specialist review before implementation  
**Current engine:** `traffic-light` in `src/engines.js`  
**Current catalogue entry:** Traffic Light Bus  
**Decision:** rebuild the learning experience; do not retain the current three-colour matching task as a pedestrian-safety game.

## 1. Why the current version is insufficient

The current engine cycles through green, red and yellow prompts and asks the child to select the matching coloured light. It uses a fixed three-state set and colour swatches. It does not show a pedestrian, crossing, traffic context, adult supervision or a safe decision. It therefore practises colour-word matching, not road safety.

A particularly serious misconception would be to imply that green means a child may automatically cross. A green vehicle signal does not guarantee that a pedestrian crossing is clear or that drivers have stopped. The child must never be taught to make a road-crossing decision independently from this game.

## 2. New learning objective

**Primary objective:** With an adult, the child can identify a pedestrian crossing context and describe a simple safe routine: stop with the accompanying adult, look and listen together, wait for the adult's instruction, and cross together only when the adult confirms it is safe.

This is awareness and rehearsal, not independent road-safety certification.

### Success evidence
During a caregiver-led discussion, the child can:
- identify the pavement/sidewalk and a marked crossing in a simple illustration;
- point to the accompanying adult as the person who makes the crossing decision;
- describe or demonstrate stopping and waiting beside the adult;
- recognise that a signal or green light alone does not mean “go now”.

A correct tap in the app is not sufficient evidence of road-safety competence.

## 3. Proposed interaction

**Working title:** “Crossing Together”

A calm illustrated scene shows a child and trusted adult standing well back from the kerb beside a marked crossing. The adult is visibly holding the child's hand or standing in a clear accompanying role. No moving vehicle animation approaches the child.

Each short scene presents one question with a safe response choice:
1. “Where do we wait?” — choose the pavement/waiting area, not the road.
2. “Who checks when it is safe?” — choose the accompanying adult, not the traffic light or child alone.
3. “What do we do while we wait?” — stay with the adult, not run ahead.
4. “When do we cross?” — only together after the adult has checked and says it is safe.

Use illustrated scenes, not isolated traffic-light colour swatches. Distractors should be plausible but never show dangerous behaviour as exciting or rewarding.

### Feedback
- Correct: describe the safe principle in plain language (“Yes. We wait here with our adult.”).
- Incorrect: no buzzer, shame or failure animation. Gently restate the principle and allow another attempt.
- Avoid “green means go”, “red means stop for pedestrians” as a complete rule, or any instruction to judge vehicle speed/distance.

## 4. Age adaptation

Do not assign exact ages until educator review. Candidate adaptations:
- **3–4:** one scene at a time; point to adult and waiting place; minimal language.
- **4–5:** order two or three illustrated steps with adult guidance.
- **5–6:** discuss why the adult checks in both directions and listens, while reinforcing that the child does not cross alone.

These are design hypotheses, not approved age assignments.

## 5. Safety and factual guardrails

- Every scene explicitly includes an accompanying adult.
- Never depict a child crossing alone.
- Never tell a child to rely only on a traffic signal, pedestrian icon, vehicle signal or presumed driver behaviour.
- Never teach that green guarantees the crossing is safe.
- Do not encourage children to approach the kerb to inspect traffic.
- Do not simulate risky near-misses, fast vehicles, collisions or frightening consequences.
- Avoid country-specific legal claims until each locale is reviewed. Road layouts, signal conventions and terminology vary.
- Caregiver-facing copy must say that the activity is a conversation aid, not a substitute for local road-safety guidance or adult supervision.

## 6. Localization and accessibility

For each supported locale:
- have a native child-language reviewer check “pavement/sidewalk”, “kerb/curb”, “crossing”, “traffic light” and adult instructions;
- have a road-safety reviewer verify local crossing conventions and imagery;
- provide narration and readable text; neither should be the only route;
- do not encode meaning through colour alone; include shape, symbol and contextual placement;
- ensure sufficient contrast, large touch targets, reduced-motion support and no time pressure;
- test RTL layout and Arabic text expansion.

## 7. Content and asset requirements

Create original, consistent illustrations for:
- adult and child waiting on the pavement;
- marked pedestrian crossing;
- adult visibly checking the crossing;
- safe waiting posture;
- crossing together with the adult.

The art must not include ambiguous signal states or a child positioned in the road. Record asset source, licence, locale suitability, accessibility text and version in the asset register. Emoji are not acceptable final safety-critical illustrations.

## 8. Session design

- Target: a short 3–5 minute caregiver-supported conversation, with a clear stopping point.
- No countdown, speed score, streak, competitive ranking or penalty.
- Allow replay and optional caregiver discussion; do not force repetition.
- Avoid presenting a score as evidence that the child is safe near roads.

## 9. Acceptance criteria before implementation can be approved

1. Educator and road-safety specialist approve the objective, scenarios, feedback and safety language.
2. Native reviewers approve all locale wording and illustrations.
3. Every scenario contains a clear adult-supervision cue.
4. No answer or feedback implies that a green signal alone makes crossing safe.
5. The activity tests the intended safe routine rather than colour recognition.
6. Wrong answers receive calm corrective explanation and retry.
7. Accessibility review confirms that colour is never the sole cue and motion is non-essential.
8. Automated tests cover every scenario, accepted response, localization fallback and dangerous-message regression.
9. Caregiver-child formative sessions confirm that children understand the adult's role; sessions must be consent-based and non-coercive.
10. Parent-facing description accurately says “practise talking about crossing safely with an adult”, not “learn to cross roads independently”.

## 10. Implementation boundary

This document does not change `src/engines.js`, catalogue metadata, translations, assets or production configuration. Do not implement the new interaction until the scenario bank, localized wording, artwork direction and specialist review are approved. Do not ship the current game under a road-safety learning claim.
