# Game 15 — Bunny Vet Clinic: redesign specification v1

**Status:** Editorial design proposal; not approved for implementation or release.  
**Current engine:** `bunny-vet` in `src/engines.js`.  
**Current catalogue title:** Bunny Vet Clinic.  
**Decision:** Redesign around gentle animal care, observation and asking a responsible adult for help. Do not frame the child as a veterinarian or teach diagnosis/treatment.

## 1. Evidence from the current implementation

The current engine defines three fixed prompt/answer pairs:
- an injured-face emoji → bandage;
- an ill-face emoji → thermometer;
- a heartbeat emoji → stethoscope.

The child is asked to match a symptom-like image to a medical instrument or item. This is a thin association task and creates several risks:
- It implies a child can infer which treatment or instrument an animal needs from a single visual cue.
- It collapses noticing a possible problem, professional examination and treatment into a simple matching answer.
- The medicine distractor can inadvertently normalise giving medicine without veterinary direction.
- The fixed three-pair format encourages memorisation and does not model the important next step: tell a trusted adult so the animal can receive appropriate care.
- Emoji facial/body symbols are ambiguous and are not a reliable representation of an animal's condition.

## 2. Recommended learning outcome

The child practises a safe, age-appropriate response when an animal may need help:

1. Notice a simple visible cue that an animal may be uncomfortable or hurt.
2. Tell a trusted adult and ask them to help.
3. Understand that a veterinarian is the trained person who examines and treats animals.
4. Treat animals gently and avoid touching, moving, feeding or giving medicine to an animal that may be hurt unless a responsible adult/veterinary professional directs it.

This is an early help-seeking and animal-kindness activity, not a medical lesson.

## 3. Provisional age band

**Provisional target: Curious Explorer (4–5).** This is an editorial proposal, not a conclusion from `minLevel`. An early-years educator must confirm it through review and child observation.

- 3–4 adaptation: identify “tell a grown-up” from two clear options; use one simple scene and short spoken language.
- 4–5 core: notice a possible need and choose to tell the caregiver/adult.
- 5–6 extension: sequence “notice → tell an adult → adult contacts/visits the vet”, while recognising that the child does not decide treatment.

Do not increase difficulty by adding more medical tools or symptoms.

## 4. Core interaction proposal

Replace symptom-to-instrument matching with short care scenarios.

Example:
- Scene: a pet rabbit is sitting quietly and has a visible, non-graphic sign that it may be uncomfortable.
- Prompt: “You notice Bunny may not feel well. What can you do?”
- Safe response: “Tell a grown-up.”
- Follow-up scene: the adult gently arranges help from a veterinarian.
- Child-facing explanation: “A grown-up can help Bunny get care. The vet knows how to check animals.”

Other scenario types may include:
- an animal has a small visible injury (no blood or graphic detail);
- an animal is frightened and needs space;
- a child sees an unfamiliar or wild animal that should not be approached.

Prompts must not ask the child to diagnose what is wrong or select a treatment.

## 5. Content and animal-welfare rules

- The child never performs an examination, gives medicine, applies a bandage, uses a thermometer/stethoscope or attempts a procedure.
- Do not teach medication names, doses, home remedies or treatment instructions.
- Do not suggest that food, milk, honey or other household items are a remedy.
- Do not encourage children to pick up, restrain, chase, carry or move an injured, frightened or unfamiliar animal.
- For wild animals, the safe action is to keep a distance and tell an adult; adults follow local wildlife guidance.
- Avoid graphic wounds, frightening illness imagery, blame or guilt.
- Do not portray all animals as wanting to be touched. Respect animal signals and personal space.
- The veterinarian's role is described simply and positively without promising that every animal will recover.

## 6. Feedback and pacing

- Reinforce the safe action: “You noticed Bunny might need help. Tell a grown-up.”
- If the child selects an unsafe action, respond calmly: “Let's ask a grown-up to help. We don't give animals medicine ourselves.”
- Never label the child as bad, careless or unkind.
- No countdown, score penalty, speed pressure, lives or punitive sound.
- Use two or three meaningful scenes, with a clear stopping point and optional replay.
- Avoid repeated identical rounds that only swap an emoji.

## 7. Accessibility and representation

- Use clear, original illustrations with non-graphic cues; emoji are prototype placeholders, not production art.
- Show a range of animals and caregivers without stereotypes.
- Provide audio replay, simple vocabulary, readable labels and non-colour cues.
- Support reduced motion, screen readers, predictable focus order and large touch targets.
- Avoid relying on facial expression alone to communicate pain or distress.

## 8. Localization

Native reviewers must validate all child-facing text and audio for en-US, en-GB, fr-FR, sk-SK, cs-CZ, de-DE, hu-HU and Arabic. Review:
- child-friendly equivalents for veterinarian, trusted adult, hurt, uncomfortable and gentle;
- locally familiar pet-care settings and animal depictions;
- wording that clearly distinguishes an adult's responsibility from the child's role;
- Arabic RTL composition, narration and mixed-script accessibility.

Do not translate medical vocabulary literally if it makes the child-facing instruction confusing or overly clinical.

## 9. Acceptance gates before implementation

1. Early-years educator approves the objective and proposed age band.
2. Veterinarian or qualified animal-welfare reviewer checks every scenario and safety instruction.
3. Every scenario has a clearly safe child action and does not imply diagnosis or treatment.
4. Formative child/caregiver sessions verify that children understand “tell an adult” and do not infer that they should handle the animal.
5. Native-language and accessibility reviews pass.
6. Content tests reject unsafe actions, treatment advice, ambiguous prompts and missing localized strings.
7. Asset provenance and licences are recorded.

## 10. Product decision

**Do not expand the existing symptom-to-tool matching mechanic.** Rebuild the game as a small animal-care and help-seeking experience. The learning value lies in recognising when to involve a responsible adult, not in memorising medical equipment.

## 11. Explicit non-goals

This game is not veterinary training, first aid, animal diagnosis, pet ownership instruction or permission for a child to approach unfamiliar animals.
