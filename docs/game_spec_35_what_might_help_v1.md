# Game redesign specification — #35 Feelings Garden

**Product:** MontiSprout  
**Status:** design proposal; requires early-years educator and child-development review before implementation  
**Current engine:** `feelings-garden` in `src/signatureEngines.js`  
**Decision:** rebuild the scenario and response model; do not retain the current single-correct-answer moral quiz.

## 1. Why the current version is insufficient

The current game chooses either “sad” or “surprised”, shows a friend who dropped blocks, and presents three responses:
- “Share & help pick up” (the only accepted answer);
- “Walk away”;
- “Take the blocks”.

This creates a simplistic moral test. It implies there is one universally correct response, although a helpful response depends on what the other child wants, whether the child is safe, and whether adult help is needed. It also treats walking away as always wrong, even though giving someone space can be respectful. The current mechanic does not teach the child to ask, listen or recognise boundaries.

## 2. New learning objective

**Primary objective:** Notice a possible feeling in a simple social situation and practise choosing a respectful next step: ask the person what they need, offer help without forcing it, respect their answer, or involve a trusted adult when appropriate.

The game must not claim to diagnose another person's feelings. A face or situation can suggest a feeling, but only the person can tell us how they feel.

### Observable success evidence
In a caregiver-supported conversation, the child can:
- describe what they notice without insisting they know exactly how another person feels;
- choose or rehearse asking “Would you like help?”;
- recognise that “no, thank you” should be respected;
- identify a trusted adult as a safe source of help when someone is hurt, unsafe or very upset.

Correct taps are practice opportunities, not a measure of empathy or character.

## 3. Interaction model

**Working title:** “What Might Help?”

Each scene contains a short illustrated situation and a prompt such as:
- “Your friend’s blocks fell down. What could you say?”
- “Your friend is sitting quietly. What could you do?”
- “Your friend says, ‘I want some space.’ What can you do?”
- “Someone is hurt. Who can help?”

The response options must include contextually valid alternatives, not one moral answer. Examples:
- “Would you like help?” — appropriate in a dropped-blocks scene.
- “I can help if you want.” — an offer, not an imposed action.
- “Okay, I’ll give you space.” — appropriate when the friend asks for space.
- “Let’s tell a trusted adult.” — appropriate for injury, danger or a problem the child cannot safely handle.

Some scenes may have more than one acceptable response. The engine must support a set of accepted options and feedback tailored to the chosen response. It must not randomly label one safe response wrong.

## 4. Scenario design and response rules

Every scenario specification must include:
- what is visibly known (actions and context);
- what is uncertain (the other person's actual feeling or preference);
- the child's safe options;
- which options are acceptable, contextually helpful, or require adult support;
- a short explanation for each accepted response;
- a caregiver discussion prompt.

Do not use facial expression alone as a definitive emotional diagnosis. Use wording such as “might feel”, “looks like they may be”, or “I wonder how they feel”.

### Example scenario A — blocks have fallen
Prompt: “The blocks fell down. What could you say?”
- “Would you like help?” — accepted; asks before helping.
- “I can help you pick them up.” — accepted if phrased as an offer.
- “Take the blocks from their hands.” — not accepted; ignores consent.
Feedback: “Asking first lets your friend choose.”

### Example scenario B — wants space
Prompt: “Your friend says they want to be alone for a little while. What can you do?”
- “Okay. I’ll give you space.” — accepted.
- “Keep asking until they play.” — not accepted; ignores their request.
- “Tell a trusted adult if you are worried they may be unsafe.” — accepted in the appropriate concern context.
Feedback: “We can respect what someone asks for. If you are worried about safety, tell an adult.”

### Example scenario C — someone is hurt
Prompt: “A friend has fallen and says they are hurt. What should you do?”
- “Get a trusted adult.” — accepted and prioritised.
- “Ask if they want you to stay nearby while you get an adult.” — accepted.
- “Try to treat the injury yourself.” — not accepted; a child should not be made responsible for treatment.

## 5. Feedback and scoring

- No moral labels such as “good child”, “bad choice” or “selfish”.
- No shame, buzzer, loss of hearts, speed timer or competitive score.
- For an accepted answer, explain the social skill in one short sentence.
- For a less suitable answer, explain the boundary calmly and allow another try.
- When multiple answers are acceptable, acknowledge them all.
- If a response depends on context, explain the condition rather than forcing a single answer.
- Do not infer or store a child's empathy, personality, emotional health or behaviour from game responses.

## 6. Age adaptation

Age-band mapping remains unassigned pending educator review. Candidate progression:
- **3–4:** one concrete scene, two simple choices, adult read-aloud, practise one short phrase such as “Help?”.
- **4–5:** distinguish asking first, offering help and respecting “no”.
- **5–6:** consider more than one reasonable response, identify when adult help is needed, and discuss uncertainty about another person's feelings.

These are design hypotheses, not approved age assignments.

## 7. Inclusion and emotional safety

- Represent varied children, family structures, abilities and communication styles respectfully.
- Include non-verbal communication and different ways to ask for help; do not imply that every child communicates the same way.
- Avoid stereotypes that associate one appearance, gender or culture with a particular emotion or behaviour.
- Avoid frightening, humiliating or emotionally intense scenarios.
- Do not make the child responsible for fixing another child's feelings.
- Make it clear that the child may seek a trusted adult and does not have to handle unsafe situations alone.

## 8. Localization and accessibility

For every supported locale:
- native child-language reviewers must check the naturalness and nuance of feeling words and social phrases;
- review whether “give space”, “ask first”, “trusted adult” and “would you like help?” translate naturally;
- provide narration and readable text; neither should be the only route;
- use contextual illustrations and optional symbols, not emoji faces as the sole emotional cue;
- support RTL Arabic layout, large touch targets, readable contrast and reduced motion;
- avoid cultural assumptions about eye contact, physical affection, sharing personal items or how children express emotion.

## 9. Acceptance criteria before implementation

1. Educator/child-development reviewer approves each scenario and accepted-response set.
2. Every scenario distinguishes observable facts from assumptions about feelings.
3. At least some scenarios accept more than one respectful response.
4. A request for space is respected; it is not automatically scored as wrong.
5. Injury, danger or overwhelming situations route the child to a trusted adult.
6. No scenario asks the child to diagnose, treat or take responsibility for another person's emotional state.
7. Feedback is calm, explanatory and non-shaming.
8. Native reviewers approve all localized language and audio.
9. Automated tests cover accepted alternatives, context-dependent responses, locale completeness and no single-answer regression.
10. Formative caregiver-child sessions check whether children understand asking, offering, respecting boundaries and getting adult help.

## 10. Implementation boundary

This document does not modify `src/signatureEngines.js`, translations, assets, catalogue metadata or production settings. Do not implement until the scenario bank, accepted-answer logic, feedback strings and localization plan are reviewed. The current version should not be described as measuring empathy or teaching a universally correct response.
