# Game redesign specification — #22 Emotion Monsters

**Product:** MontiSprout  
**Status:** source-informed design proposal; requires early-years educator and child-development review  
**Current engine:** `emotion-monsters` in `src/engines.js`  
**Decision:** replace emoji-to-emotion matching with contextual emotional vocabulary and noticing cues. Keep this distinct from #35, which practises respectful social responses.

## 1. Current implementation findings

The current game has three fixed rounds. Each displays a theatre-mask prompt and a localized emotion word, then asks the child to choose one of three emoji faces:
- happy;
- sad;
- sleepy or surprised, depending on the round.

The prompt itself names the answer category and the matching emoji is the only accepted response. This mainly tests matching a word to a familiar emoji. It does not teach children to notice contextual clues, express uncertainty, connect situations with a range of possible feelings, or describe their own experience. Sleepiness is a state, not necessarily an emotion, and should not be presented as a peer emotion category.

## 2. Distinct role versus #35

**#22 Emotion Monsters — emotional vocabulary and noticing:** help children notice and name a range of possible feelings in themselves or a fictional character, using context and gentle language. It is not a social decision quiz.

**#35 What Might Help? — respectful response and boundaries:** practise asking, offering help, respecting a person's answer, and involving a trusted adult. It is not an emotion-recognition test.

Do not merge the two merely because both mention feelings. Their observable learning objectives are different.

## 3. Primary learning objective

Children practise:
- learning and using a small, developmentally appropriate vocabulary of feeling words;
- noticing contextual clues (what happened, what a character says, and optional body sensations);
- understanding that the same event can feel different to different people;
- expressing uncertainty: “might feel”, “could be”, “I wonder”;
- recognising that a person is the best source for describing their own feelings.

The game must not claim to read faces, diagnose emotion, assess empathy, or infer a child's mental health.

## 4. Proposed interaction

Working title: **“The Feelings Weather Station”** (title is provisional and needs localization review).

Each round presents a short, gentle illustrated situation with a character's words or actions. Example:
- “Mira's tower fell just before she finished it. She says, ‘Oh no!’ What might Mira be feeling?”
- “Sam is waiting for a turn and says, ‘I can't wait!’ What might Sam be feeling?”
- “A new sound surprises Noor. Noor steps back and looks around. What might Noor be feeling?”

Use two or more plausible choices where the scene genuinely permits them. Do not mark an answer wrong merely because a different feeling is also possible. Feedback should point to the evidence and acknowledge uncertainty: “That could be one feeling. People can feel different things.”

At least one activity should invite the child to choose a feeling word for themselves, with an explicit “I'd rather not say” / skip option and no recording of the response.

## 5. Content design rules

Every scene must define:
- the observable event and exact character words/actions;
- the feeling words being introduced and their child-friendly definitions;
- which answers are plausible and why;
- whether more than one answer should be accepted;
- a short non-judgmental explanation;
- one optional caregiver conversation prompt.

Use a balanced vocabulary set selected by educators and native reviewers. Candidate concepts include happy, sad, worried, frustrated, excited, surprised, calm and proud. Do not assume these translate one-to-one across locales. Do not overload a round with near-synonyms before the child has the vocabulary to distinguish them.

Do not use a facial expression as the sole evidence. Illustrations may support a scene but must not function as a universal emotion code. Avoid assigning fixed colours, animals, monsters, genders or character designs to particular emotions.

Avoid frightening scenarios, humiliation, grief/death, violence, threats, or emotionally intense content. A child should never be required to disclose a personal experience.

## 6. Feedback and scoring

- No speed, countdown, lives, punitive reset, shame or competitive score.
- Do not use “You know exactly how they feel” or “That is definitely how they feel.”
- Use calibrated language: “That might fit”, “What clue did you notice?”, “They could feel more than one thing.”
- When multiple choices are plausible, accept them or invite a gentle discussion; never force a single answer for an ambiguous scene.
- Do not score the child's empathy, personality, emotional maturity or mental health.
- Do not save self-reported feelings or scenario choices to a child profile.

## 7. Candidate progression (age bands remain unassigned)

These are hypotheses for educator review, not approved age assignments:

- **Early stage:** one concrete event, two clearly distinct feeling words, adult read-aloud, optional pointing rather than speaking.
- **Developing stage:** short contextual clues and a wider but still familiar vocabulary; accept more than one plausible feeling where appropriate.
- **More advanced stage:** distinguish similar words using context, notice that people may feel differently about the same event, and practise “I wonder” language.

Do not assign the bands from `minLevel`. An early-years educator must map cognitive, language and attention demands to the three age bands.

## 8. Inclusion, safeguarding and localization

- Represent varied children, abilities, family structures and communication styles without stereotypes.
- Include non-verbal ways to participate; do not imply that every child must make eye contact, speak, smile or show feelings on their face.
- Never imply that a child is responsible for changing another person's feelings.
- Include trusted-adult guidance in any scene involving injury, danger or distress beyond an ordinary everyday setback.
- Native child-language reviewers must validate feeling vocabulary, nuance, audio pronunciation and sentence naturalness in all supported locales.
- Review Arabic RTL layout and culturally sensitive illustrations; do not translate emotion terms mechanically.
- Provide narration and readable text, large touch targets, sufficient contrast, reduced motion and a skip option.
- Do not use emoji faces as the final learning-critical art.

## 9. Acceptance criteria before implementation

1. Educator/child-development reviewer approves the objective, vocabulary and every scenario.
2. Scenarios use contextual evidence and do not treat facial expression as a definitive diagnosis.
3. Ambiguous scenes accept multiple plausible feelings or explicitly teach uncertainty.
4. Sleepiness is not presented as an emotion category.
5. The game is clearly distinct from #35: no social-response scoring or forced advice about what to do to another person.
6. No child is required to disclose a personal feeling or experience.
7. No emotion, personality or mental-health inference is stored.
8. Native reviewers approve all supported locale content and audio.
9. Automated tests cover accepted alternatives, ambiguity handling, skip behaviour and localization completeness.
10. Caregiver-led formative sessions confirm children understand the wording without pressure and that feedback does not imply mind-reading.

## 10. Implementation boundary

This document does not modify runtime code, translations, artwork, age metadata, unlock rules, subscription promises or production settings. Do not implement until the scene bank, accepted-answer model, feedback strings and localization plan are reviewed.
