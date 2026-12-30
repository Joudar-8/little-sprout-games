import { sound } from './audio.js';
import { UI_STRINGS, t, gc, normalizeLang } from './i18n.js';
import { runSignatureEngine } from './signatureEngines.js';
import { getChoiceCountForLevel, getCountTargetForLevelRound, createGameTransitionGuard } from './gameDifficulty.js';

const COLOR_HEX = {
  red: '#EF4444',
  blue: '#3B82F6',
  yellow: '#FACC15',
  green: '#22C55E',
  purple: '#A855F7',
  orange: '#F97316',
  pink: '#EC4899'
};

const SHAPE_SVGS = {
  circle: (c) => `<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="30" fill="${c}" stroke="#fff" stroke-width="4"/></svg>`,
  triangle: (c) => `<svg viewBox="0 0 80 80"><polygon points="40,10 72,68 8,68" fill="${c}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>`,
  square: (c) => `<svg viewBox="0 0 80 80"><rect x="12" y="12" width="56" height="56" rx="10" fill="${c}" stroke="#fff" stroke-width="4"/></svg>`,
  star: (c) => `<svg viewBox="0 0 80 80"><polygon points="40,6 49,28 73,30 55,46 60,70 40,57 20,70 25,46 7,30 31,28" fill="${c}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>`,
  heart: (c) => `<svg viewBox="0 0 80 80"><path d="M40 68 C15 50 10 34 14 23 C18 12 31 12 40 23 C49 12 62 12 66 23 C70 34 65 50 40 68 Z" fill="${c}" stroke="#fff" stroke-width="3"/></svg>`
};

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickRandom(arr, count) {
  return shuffle(arr).slice(0, count);
}

export function mountGame({ game, lang, audioLang, level = 1, container, onRoundProgress, onComplete }) {
  let round = 1;
  const totalRounds = 3;
  let cleanupFns = [];
  let disposed = false;
  const pendingTimers = new Set();
  const transition = createGameTransitionGuard();

  function schedule(fn, delay) {
    const timer = setTimeout(() => {
      pendingTimers.delete(timer);
      if (!disposed) fn();
    }, delay);
    pendingTimers.add(timer);
    return timer;
  }

  const normLang = normalizeLang(lang);
  const speakLang = normalizeLang(audioLang || lang);
  const dict = UI_STRINGS[normLang] || UI_STRINGS['en-US'];
  const adict = UI_STRINGS[speakLang] || UI_STRINGS['en-US'];
  const content = gc(normLang);
  const acontent = gc(speakLang);

  function numGlyph(n) {
    return content.numGlyphs[n] ?? String(n);
  }

  function audioNumGlyph(n) {
    return acontent?.numGlyphs?.[n] ?? null;
  }

  function numWord(n) {
    return content?.numWords?.[n] ?? String(n);
  }

  function audioNumWord(n) {
    return acontent?.numWords?.[n] ?? null;
  }

  function setRound(r) {
    round = r;
    onRoundProgress(round, totalRounds);
  }

  function nextRoundOrWin() {
    if (!transition.lock()) return;
    sound.playSuccess();
    if (round < totalRounds) {
      schedule(() => {
        setRound(round + 1);
        transition.unlock();
        renderRound();
      }, 650);
    } else {
      schedule(() => {
        if (!transition.complete()) return;
        sound.playFanfare();
        onComplete();
      }, 550);
    }
  }

  function clearStage() {
    cleanupFns.forEach((fn) => fn());
    cleanupFns = [];
    container.innerHTML = '';
  }

  function showFeedback(isGood, customText) {
    const fb = container.querySelector('.game-feedback');
    if (!fb) return;
    fb.textContent = customText || (isGood ? t(lang, 'greatJob') : t(lang, 'tryAgain'));
    fb.className = `game-feedback ${isGood ? 'is-good' : 'is-bad'}`;
  }

  function renderPromptBar(text, visualHtml = '') {
    return `
      <div class="game-prompt-bar">
        ${visualHtml ? `<div class="prompt-visual">${visualHtml}</div>` : ''}
        <p class="prompt-text">${text}</p>
        <button type="button" class="speak-btn" aria-label="Speak prompt">🔊</button>
      </div>
      <div class="game-feedback" aria-live="polite"></div>
    `;
  }

  function disableSpeakButton() {
    const btn = container.querySelector('.speak-btn');
    if (btn) {
      btn.disabled = true;
      btn.setAttribute('aria-disabled', 'true');
    }
  }

  function attachSpeak(text, speakTextOverride) {
    const spoken =
      speakTextOverride !== undefined
        ? speakTextOverride
        : speakLang === normLang
          ? text
          : null;
    if (!spoken) {
      disableSpeakButton();
      return;
    }
    const btn = container.querySelector('.speak-btn');
    if (btn) {
      btn.addEventListener('click', () => sound.speak(spoken, speakLang));
    }
    sound.speak(spoken, speakLang);
  }

  function renderChoiceGrid(promptText, visualHtml, options, onPick, speakTextOverride) {
    container.innerHTML = `
      ${renderPromptBar(promptText, visualHtml)}
      <div class="choice-grid">
        ${options
          .map(
            (opt, idx) => `
          <button type="button" class="choice-card" data-idx="${idx}" style="${opt.bg ? `--card-accent:${opt.bg}` : ''}">
            <span class="choice-visual">${opt.visual}</span>
            ${opt.label ? `<span class="choice-label">${opt.label}</span>` : ''}
          </button>
        `
          )
          .join('')}
      </div>
    `;
    attachSpeak(promptText, speakTextOverride);
    container.querySelectorAll('.choice-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (transition.isLocked()) return;
        const idx = Number(btn.dataset.idx);
        onPick(options[idx], btn);
      });
    });
  }

  function renderRound() {
    clearStage();
    const eng = game.engine;

    if (
      runSignatureEngine({
        engine: eng,
        lang: normLang,
        audioLang: speakLang,
        level,
        container,
        helpers: { renderChoiceGrid, renderPromptBar, attachSpeak, showFeedback, nextRoundOrWin, numGlyph }
      })
    ) {
      return;
    }

    // 1. Bubble Letters (#1) — uses language-specific alphabet & starter words!
    if (eng === 'bubble-letters') {
      const pool = Array.isArray(content?.alphabet) ? content.alphabet : [];
      if (!pool.length) return;
      const targetObj = pool[(round * 2 + Math.floor(Math.random() * 3)) % pool.length];
      const choiceCount = Math.min(pool.length, getChoiceCountForLevel(level, { min: 2, max: 5 }));
      const distractors = pickRandom(
        pool.filter((x) => x.letter !== targetObj.letter),
        choiceCount - 1
      );
      const items = shuffle([targetObj, ...distractors]);
      const prompt = content.prompts.popLetter
        .replace('{l}', targetObj.letter)
        .replace('{w}', targetObj.word);

      container.innerHTML = `
        ${renderPromptBar(prompt, `<span class="big-badge">${targetObj.emoji}</span>`)}
        <div class="bubble-arena">
          ${items
            .map(
              (item, i) => `
            <button type="button" class="bubble-btn" data-val="${item.letter}" style="--delay:${(i * 0.25).toFixed(2)}s">
              <span>${item.letter}</span>
            </button>
          `
            )
            .join('')}
        </div>
      `;
      const audioPrompt =
        speakLang === normLang && targetObj?.letter && targetObj?.word
          ? `${targetObj.letter}, ${targetObj.word}`
          : null;
      attachSpeak(`${targetObj.letter}, ${targetObj.word}`, audioPrompt);
      container.querySelectorAll('.bubble-btn').forEach((b) => {
        b.addEventListener('click', () => {
          if (transition.isLocked() || b.classList.contains('popped')) return;
          if (b.dataset.val === targetObj.letter) {
            sound.playPop();
            b.classList.add('popped');
            showFeedback(true);
            nextRoundOrWin();
          } else {
            sound.playOops();
            b.classList.add('wobble');
            setTimeout(() => b.classList.remove('wobble'), 400);
            showFeedback(false);
          }
        });
      });
      return;
    }

    // 1b. Bubble Numbers (#23) — uses language-specific number glyphs & words!
    if (eng === 'bubble-numbers') {
      const pool = [1, 2, 3, 4, 5, 6, 7, 8, 9];
      const targetNum = pool[(round * 2 + Math.floor(Math.random() * 3)) % pool.length];
      const distractors = pickRandom(
        pool.filter((x) => x !== targetNum),
        4
      );
      const items = shuffle([targetNum, targetNum, ...distractors]);
      let remaining = 2;
      const prompt = content.prompts.popNumber
        .replace('{n}', numGlyph(targetNum))
        .replace('{w}', numWord(targetNum));

      container.innerHTML = `
        ${renderPromptBar(prompt, `<span class="big-badge">${numGlyph(targetNum)}</span>`)}
        <div class="bubble-arena">
          ${items
            .map(
              (n, i) => `
            <button type="button" class="bubble-btn" data-val="${n}" style="--delay:${(i * 0.25).toFixed(2)}s">
              <span>${numGlyph(n)}</span>
            </button>
          `
            )
            .join('')}
        </div>
      `;
      attachSpeak(numWord(targetNum), audioNumWord(targetNum));
      container.querySelectorAll('.bubble-btn').forEach((b) => {
        b.addEventListener('click', () => {
          if (b.classList.contains('popped')) return;
          if (Number(b.dataset.val) === targetNum) {
            sound.playPop();
            b.classList.add('popped');
            remaining--;
            if (remaining <= 0) {
              showFeedback(true);
              nextRoundOrWin();
            }
          } else {
            sound.playOops();
            b.classList.add('wobble');
            setTimeout(() => b.classList.remove('wobble'), 400);
            showFeedback(false);
          }
        });
      });
      return;
    }

    // 2. Rainbow Jellyfish Colors (#2)
    if (eng === 'jellyfish-colors') {
      const keys = Object.keys(COLOR_HEX);
      const choiceCount = Math.min(keys.length, getChoiceCountForLevel(level, { min: 2, max: 4 }));
      const choices = pickRandom(keys, choiceCount);
      const target = choices[0];
      const shuffled = shuffle(choices);
      const prompt = content.prompts.findColor.replace('{c}', dict.colors[target]);
      const visual = `<span class="jelly-badge" style="background:${COLOR_HEX[target]}">🪼</span>`;
      const options = shuffled.map((k) => ({
        id: k,
        bg: COLOR_HEX[k],
        visual: `<span class="color-blob" style="background:${COLOR_HEX[k]}"><span class="color-mark" aria-hidden="true">${({ red: '▲', blue: '■', yellow: '★', green: '●', purple: '◆', orange: '⬢', pink: '♥' })[k]}</span></span>`,
        label: dict.colors[k]
      }));
      const audioColor = adict?.colors?.[target];
      const audioFindColor =
        audioColor && acontent?.prompts?.findColor
          ? acontent.prompts.findColor.replace('{c}', audioColor)
          : null;
      renderChoiceGrid(
        prompt,
        visual,
        options,
        (opt, btn) => {
          if (opt.id === target) {
            btn.classList.add('is-correct');
            showFeedback(true);
            nextRoundOrWin();
          } else {
            sound.playOops();
            btn.classList.add('wobble');
            setTimeout(() => btn.classList.remove('wobble'), 400);
            showFeedback(false);
          }
        },
        audioFindColor
      );
      return;
    }

    // 3. Sorting Baskets (#3 Laundry, #19 Harvest, #28 Recycle)
    if (eng === 'laundry-sort' || eng === 'harvest-sort' || eng === 'recycle-sort') {
      let categories, items;
      if (eng === 'laundry-sort') {
        categories = [
          { id: 'red', label: dict.colors.red, audioLabel: adict?.colors?.red ?? null, color: COLOR_HEX.red, icon: '🧺', marker: '▲' },
          { id: 'blue', label: dict.colors.blue, audioLabel: adict?.colors?.blue ?? null, color: COLOR_HEX.blue, icon: '🧺', marker: '■' },
          { id: 'yellow', label: dict.colors.yellow, audioLabel: adict?.colors?.yellow ?? null, color: COLOR_HEX.yellow, icon: '🧺', marker: '★' }
        ];
        items = [
          { cat: 'red', visual: '🧦', tint: COLOR_HEX.red },
          { cat: 'blue', visual: '👕', tint: COLOR_HEX.blue },
          { cat: 'yellow', visual: '🧢', tint: COLOR_HEX.yellow }
        ];
      } else if (eng === 'harvest-sort') {
        categories = [
          { id: 'apple', label: dict.items.apple, audioLabel: adict?.items?.apple ?? null, color: '#EF4444', icon: '🧺' },
          { id: 'carrot', label: dict.items.carrot, audioLabel: adict?.items?.carrot ?? null, color: '#F97316', icon: '🧺' },
          { id: 'banana', label: dict.items.banana, audioLabel: adict?.items?.banana ?? null, color: '#FACC15', icon: '🧺' }
        ];
        items = [
          { cat: 'apple', visual: '🍎' },
          { cat: 'carrot', visual: '🥕' },
          { cat: 'banana', visual: '🍌' }
        ];
      } else {
        categories = [
          { id: 'paper', label: dict.items.paper, audioLabel: adict?.items?.paper ?? null, color: '#3B82F6', icon: '♻️' },
          { id: 'bottle', label: dict.items.bottle, audioLabel: adict?.items?.bottle ?? null, color: '#22C55E', icon: '♻️' },
          { id: 'core', label: dict.items.core, audioLabel: adict?.items?.core ?? null, color: '#92400E', icon: '🌱' }
        ];
        items = [
          { cat: 'paper', visual: '📄' },
          { cat: 'bottle', visual: '🍾' },
          { cat: 'core', visual: '🍎' }
        ];
      }
      const currentItem = items[(round - 1) % items.length];
      const targetCat = categories.find((c) => c.id === currentItem.cat);
      const laundryChoiceCount = Math.min(categories.length, getChoiceCountForLevel(level, { min: 2, max: 3 }));
      const visibleCategories = eng === 'laundry-sort'
        ? [targetCat, ...pickRandom(categories.filter((c) => c.id !== targetCat.id), laundryChoiceCount - 1)]
        : categories;
      const prompt = targetCat.label;
      renderChoiceGrid(
        prompt,
        `<span class="big-emoji" style="${currentItem.tint ? `filter:drop-shadow(0 0 8px ${currentItem.tint})` : ''}">${currentItem.visual}</span>`,
        visibleCategories.map((c) => ({
          id: c.id,
          bg: c.color,
          visual: `<span class="basket-icon" style="background:${c.color}">${c.icon}${c.marker ? `<span class="basket-marker" aria-hidden="true">${c.marker}</span>` : ''}</span>`,
          label: c.label
        })),
        (opt, btn) => {
          if (opt.id === currentItem.cat) {
            btn.classList.add('is-correct');
            showFeedback(true);
            nextRoundOrWin();
          } else {
            sound.playOops();
            btn.classList.add('wobble');
            setTimeout(() => btn.classList.remove('wobble'), 400);
            showFeedback(false);
          }
        },
        targetCat.audioLabel
      );
      return;
    }

    // 4. Shape Rocket (#4)
    if (eng === 'shape-rocket') {
      const shapeKeys = Object.keys(SHAPE_SVGS);
      const shapeChoiceCount = Math.min(shapeKeys.length, getChoiceCountForLevel(level, { min: 2, max: 4 }));
      const picked = pickRandom(shapeKeys, shapeChoiceCount);
      const target = picked[0];
      const prompt = content.prompts.findShape.replace('{s}', dict.shapes[target]);
      const options = shuffle(picked).map((s) => ({
        id: s,
        visual: SHAPE_SVGS[s]('#3B82F6'),
        label: dict.shapes[s]
      }));
      const audioShape = adict?.shapes?.[target];
      const audioFindShape =
        audioShape && acontent?.prompts?.findShape
          ? acontent.prompts.findShape.replace('{s}', audioShape)
          : null;
      renderChoiceGrid(
        prompt,
        SHAPE_SVGS[target]('#F59E0B'),
        options,
        (opt, btn) => {
          if (opt.id === target) {
            btn.classList.add('is-correct');
            showFeedback(true);
            nextRoundOrWin();
          } else {
            sound.playOops();
            btn.classList.add('wobble');
            setTimeout(() => btn.classList.remove('wobble'), 400);
            showFeedback(false);
          }
        },
        audioFindShape
      );
      return;
    }

    // 5. Count Objects (#5 Soup Pot, #20 Fireflies) — localized prompt & number glyphs!
    if (eng === 'soup-count' || eng === 'firefly-count') {
      const clamped = getCountTargetForLevelRound(level, round);
      const itemEmoji = eng === 'soup-count' ? ['🥕', '🥔', '🌽', '🍅'][round % 4] : '✨';
      const frameEmoji = eng === 'soup-count' ? '🍲' : '🫙';
      const nums = [1, 2, 3, 4, 5];
      container.innerHTML = `
        ${renderPromptBar(content.prompts.countItems, `<span class="big-emoji">${frameEmoji}</span>`)}
        <div class="count-stage ${eng === 'firefly-count' ? 'is-night' : ''}" role="img" aria-label="${numWord(clamped)}">
          ${Array.from({ length: clamped })
            .map((_, i) => `<span class="count-item" style="--i:${i}">${itemEmoji}</span>`)
            .join('')}
        </div>
        <div class="number-row">
          ${nums.map((n) => `<button type="button" class="num-btn" data-n="${n}" aria-label="${numWord(n)}">${numGlyph(n)}</button>`).join('')}
        </div>
      `;
      attachSpeak(content.prompts.countItems, acontent?.prompts?.countItems ?? null);
      container.querySelectorAll('.num-btn').forEach((b) => {
        b.addEventListener('click', () => {
          if (transition.isLocked()) return;
          if (Number(b.dataset.n) === clamped) {
            b.classList.add('is-correct');
            showFeedback(true, `${numGlyph(clamped)} — ${numWord(clamped)}!`);
            const numAudio = audioNumWord(clamped);
            if (numAudio) sound.speak(numAudio, speakLang);
            nextRoundOrWin();
          } else {
            sound.playOops();
            b.classList.add('wobble');
            setTimeout(() => b.classList.remove('wobble'), 400);
            showFeedback(false);
          }
        });
      });
      return;
    }

    // 6. Memory Pairs (#6 Dino Fossil Dig, #10 Cupcake Match)
    if (eng === 'fossil-dig' || eng === 'cupcake-memory') {
      const icons = eng === 'fossil-dig' ? ['🦴', '🦕', '🥚'] : ['🧁', '🍩', '🍪'];
      const deck = shuffle([...icons, ...icons]);
      let flipped = [];
      let matched = 0;
      let locked = false;
      const cover = eng === 'fossil-dig' ? '🪨' : '🎀';
      container.innerHTML = `
        ${renderPromptBar(game.titles[lang] || game.titles.en)}
        <div class="memory-grid">
          ${deck
            .map(
              (icon, i) => `
            <button type="button" class="memory-card" data-i="${i}" data-icon="${icon}">
              <span class="card-front">${cover}</span>
              <span class="card-back">${icon}</span>
            </button>
          `
            )
            .join('')}
        </div>
      `;
      disableSpeakButton();
      container.querySelectorAll('.memory-card').forEach((card) => {
        card.addEventListener('click', () => {
          if (locked || card.classList.contains('is-flipped') || card.classList.contains('is-matched')) return;
          sound.playPop();
          card.classList.add('is-flipped');
          flipped.push(card);
          if (flipped.length === 2) {
            locked = true;
            const [a, b] = flipped;
            if (a.dataset.icon === b.dataset.icon) {
              a.classList.add('is-matched');
              b.classList.add('is-matched');
              matched++;
              flipped = [];
              locked = false;
              sound.playSuccess();
              if (matched === icons.length) {
                showFeedback(true);
                setTimeout(() => {
                  sound.playFanfare();
                  onComplete();
                }, 600);
              }
            } else {
              setTimeout(() => {
                a.classList.remove('is-flipped');
                b.classList.remove('is-flipped');
                flipped = [];
                locked = false;
              }, 700);
            }
          }
        });
      });
      return;
    }

    // 7. Odd One Out (#7 Space Cat) — localized words on every card!
    if (eng === 'odd-one-out') {
      const sets = [
        {
          group: [
            { v: '🍎', l: content.words.apple },
            { v: '🍌', l: content.words.banana },
            { v: '🍇', l: content.words.grapes }
          ],
          odd: { v: '🚀', l: content.words.rocket }
        },
        {
          group: [
            { v: '🐶', l: content.words.dog },
            { v: '🐱', l: content.words.cat },
            { v: '🐰', l: content.words.bunny }
          ],
          odd: { v: '🚗', l: content.words.car }
        },
        {
          group: [
            { v: '⭐', l: content.words.star },
            { v: '🌙', l: content.words.moon },
            { v: '☀️', l: content.words.sun }
          ],
          odd: { v: '🍕', l: content.words.pizza }
        }
      ];
      const set = sets[(round - 1) % sets.length];
      const opts = shuffle([
        ...set.group.map((x) => ({ visual: x.v, label: x.l, isOdd: false })),
        { visual: set.odd.v, label: set.odd.l, isOdd: true }
      ]);
      renderChoiceGrid(
        content.prompts.oddOneOut,
        '🐱',
        opts,
        (opt, btn) => {
          if (opt.isOdd) {
            btn.classList.add('is-correct');
            showFeedback(true);
            nextRoundOrWin();
          } else {
            sound.playOops();
            btn.classList.add('wobble');
            setTimeout(() => btn.classList.remove('wobble'), 400);
            showFeedback(false);
          }
        },
        acontent?.prompts?.oddOneOut ?? null
      );
      return;
    }

    // 8. Pattern Next (#8 Jungle Patterns, #27 Train Letters) — language-specific train letters!
    if (eng === 'jungle-pattern' || eng === 'train-letters') {
      const seqs =
        eng === 'jungle-pattern'
          ? [
              { seq: ['🐒', '🍌', '🐒', '🍌', '🐒'], ans: '🍌', choices: [{ v: '🍌', l: content.words.banana }, { v: '🐒', l: content.words.monkey }, { v: '🍍', l: content.words.pineapple }] },
              { seq: ['🦁', '🌴', '🦁', '🌴', '🦁'], ans: '🌴', choices: [{ v: '🌴', l: content.words.palm }, { v: '🦁', l: content.words.lion }, { v: '🐘', l: content.words.elephant }] },
              { seq: ['🦜', '🦜', '🌺', '🦜', '🦜'], ans: '🌺', choices: [{ v: '🌺', l: content.words.flower }, { v: '🦜', l: content.words.parrot }, { v: '🥥', l: content.words.coconut }] }
            ]
          : content.trainSeqs.map((item) => ({
              seq: item.seq,
              ans: item.ans,
              choices: item.choices.map((c) => ({ v: c, l: '' }))
            }));
      const cur = seqs[(round - 1) % seqs.length];
      const promptText = eng === 'jungle-pattern' ? content.prompts.completePattern : content.prompts.trainMissing;
      const audioPromptText =
        eng === 'jungle-pattern'
          ? (acontent?.prompts?.completePattern ?? null)
          : (acontent?.prompts?.trainMissing ?? null);
      container.innerHTML = `
        ${renderPromptBar(promptText)}
        <div class="pattern-row">
          ${cur.seq.map((s) => `<span class="pattern-tile">${s}</span>`).join('')}
          <span class="pattern-tile is-missing">?</span>
        </div>
        <div class="choice-grid">
          ${shuffle(cur.choices)
            .map(
              (c) => `
            <button type="button" class="choice-card" data-val="${c.v}">
              <span class="choice-visual">${c.v}</span>
              ${c.l ? `<span class="choice-label">${c.l}</span>` : ''}
            </button>
          `
            )
            .join('')}
        </div>
      `;
      attachSpeak(promptText, audioPromptText);
      container.querySelectorAll('.choice-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (btn.dataset.val === cur.ans) {
            btn.classList.add('is-correct');
            showFeedback(true);
            nextRoundOrWin();
          } else {
            sound.playOops();
            btn.classList.add('wobble');
            setTimeout(() => btn.classList.remove('wobble'), 400);
            showFeedback(false);
          }
        });
      });
      return;
    }

    // 9. Submarine Size Sort (#9)
    if (eng === 'submarine-size') {
      const wantBig = round % 2 === 1;
      const creatures = [
        { e: '🐳', w: content.words.whale },
        { e: '🐙', w: content.words.octopus },
        { e: '🐠', w: content.words.fish }
      ];
      const cur = creatures[round - 1];
      const label = wantBig ? content.prompts.findBiggest : content.prompts.findSmallest;
      const audioLabel = wantBig
        ? (acontent?.prompts?.findBiggest ?? null)
        : (acontent?.prompts?.findSmallest ?? null);
      const sizes = shuffle([
        { key: 'small', scale: 0.65, label: dict.opposites.small },
        { key: 'med', scale: 1.0, label: cur.w },
        { key: 'big', scale: 1.45, label: dict.opposites.big }
      ]);
      const targetKey = wantBig ? 'big' : 'small';
      renderChoiceGrid(
        label,
        '🤿',
        sizes.map((s) => ({
          id: s.key,
          visual: `<span style="display:inline-block;transform:scale(${s.scale})">${cur.e}</span>`,
          label: s.label
        })),
        (opt, btn) => {
          if (opt.id === targetKey) {
            btn.classList.add('is-correct');
            showFeedback(true);
            nextRoundOrWin();
          } else {
            sound.playOops();
            btn.classList.add('wobble');
            setTimeout(() => btn.classList.remove('wobble'), 400);
            showFeedback(false);
          }
        },
        audioLabel
      );
      return;
    }

    // 10. Prompt-and-Match Games (#11, #15, #17, #18, #22, #24)
    if (['opposites-match', 'bunny-vet', 'weather-bear', 'shadow-safari', 'emotion-monsters', 'bug-habitat'].includes(eng)) {
      let pairs = [];
      if (eng === 'opposites-match') {
        pairs = [
          { q: '🔥', qLabel: dict.opposites.hot, aLabel: adict?.opposites?.hot ?? null, ans: '❄️', ansLabel: dict.opposites.cold, others: [{ v: '☀️', l: content.words.sun }, { v: '🌡️', l: dict.items.thermometer }] },
          { q: '☀️', qLabel: dict.opposites.day, aLabel: adict?.opposites?.day ?? null, ans: '🌙', ansLabel: dict.opposites.night, others: [{ v: '⭐', l: content.words.star }, { v: '🔥', l: dict.opposites.hot }] },
          { q: '🐘', qLabel: dict.opposites.big, aLabel: adict?.opposites?.big ?? null, ans: '🐭', ansLabel: dict.opposites.small, others: [{ v: '🦁', l: content.words.lion }, { v: '🦒', l: content.words.giraffe }] }
        ];
      } else if (eng === 'bunny-vet') {
        pairs = [
          { q: '🤕', qLabel: dict.items.bandage, aLabel: adict?.items?.bandage ?? null, ans: '🩹', ansLabel: dict.items.bandage, others: [{ v: '🌡️', l: dict.items.thermometer }, { v: '🩺', l: dict.items.stethoscope }] },
          { q: '🤒', qLabel: dict.items.thermometer, aLabel: adict?.items?.thermometer ?? null, ans: '🌡️', ansLabel: dict.items.thermometer, others: [{ v: '🩹', l: dict.items.bandage }, { v: '🍯', l: dict.items.medicine }] },
          { q: '💓', qLabel: dict.items.stethoscope, aLabel: adict?.items?.stethoscope ?? null, ans: '🩺', ansLabel: dict.items.stethoscope, others: [{ v: '🩹', l: dict.items.bandage }, { v: '🥕', l: dict.items.carrot }] }
        ];
      } else if (eng === 'weather-bear') {
        pairs = [
          { q: '🌧️', qLabel: dict.weather.rain, aLabel: adict?.weather?.rain ?? null, ans: '☂️', ansLabel: dict.items.umbrella, others: [{ v: '🕶️', l: dict.items.sunglasses }, { v: '🧤', l: dict.items.scarf }] },
          { q: '❄️', qLabel: dict.weather.snow, aLabel: adict?.weather?.snow ?? null, ans: '🧤', ansLabel: dict.items.scarf, others: [{ v: '☂️', l: dict.items.umbrella }, { v: '🕶️', l: dict.items.sunglasses }] },
          { q: '☀️', qLabel: dict.weather.sun, aLabel: adict?.weather?.sun ?? null, ans: '🕶️', ansLabel: dict.items.sunglasses, others: [{ v: '☂️', l: dict.items.umbrella }, { v: '🧥', l: dict.items.jacket }] }
        ];
      } else if (eng === 'shadow-safari') {
        const audioShadowPrompt = (key) => {
          const tmpl = acontent?.prompts?.shadowOf;
          const w = acontent?.words?.[key];
          return tmpl && w ? tmpl.replace('{w}', w) : null;
        };
        pairs = [
          { q: '🦁', qLabel: content.prompts.shadowOf.replace('{w}', content.words.lion), aLabel: audioShadowPrompt('lion'), ans: '🦁', ansLabel: content.words.lion, isShadow: true, others: [{ v: '🐘', l: content.words.elephant }, { v: '🦒', l: content.words.giraffe }] },
          { q: '🐘', qLabel: content.prompts.shadowOf.replace('{w}', content.words.elephant), aLabel: audioShadowPrompt('elephant'), ans: '🐘', ansLabel: content.words.elephant, isShadow: true, others: [{ v: '🦓', l: content.words.zebra }, { v: '🦁', l: content.words.lion }] },
          { q: '🦒', qLabel: content.prompts.shadowOf.replace('{w}', content.words.giraffe), aLabel: audioShadowPrompt('giraffe'), ans: '🦒', ansLabel: content.words.giraffe, isShadow: true, others: [{ v: '🐘', l: content.words.elephant }, { v: '🐒', l: content.words.monkey }] }
        ];
      } else if (eng === 'emotion-monsters') {
        pairs = [
          { q: '🎭', qLabel: dict.emotions.happy, aLabel: adict?.emotions?.happy ?? null, ans: '😄', ansLabel: dict.emotions.happy, others: [{ v: '😢', l: dict.emotions.sad }, { v: '😴', l: dict.emotions.sleepy }] },
          { q: '🎭', qLabel: dict.emotions.sad, aLabel: adict?.emotions?.sad ?? null, ans: '😢', ansLabel: dict.emotions.sad, others: [{ v: '😄', l: dict.emotions.happy }, { v: '😮', l: dict.emotions.surprised }] },
          { q: '🎭', qLabel: dict.emotions.sleepy, aLabel: adict?.emotions?.sleepy ?? null, ans: '😴', ansLabel: dict.emotions.sleepy, others: [{ v: '😄', l: dict.emotions.happy }, { v: '😮', l: dict.emotions.surprised }] }
        ];
      } else {
        pairs = [
          { q: '🐝', qLabel: dict.items.bee, aLabel: adict?.items?.bee ?? null, ans: '🌸', ansLabel: dict.items.flower, others: [{ v: '🪨', l: '' }, { v: '🌊', l: '' }] },
          { q: '🐸', qLabel: dict.items.frog, aLabel: adict?.items?.frog ?? null, ans: '🪷', ansLabel: dict.items.lilypad, others: [{ v: '🌵', l: '' }, { v: '❄️', l: '' }] },
          { q: '🦋', qLabel: dict.items.butterfly, aLabel: adict?.items?.butterfly ?? null, ans: '🌿', ansLabel: dict.items.leaf, others: [{ v: '🔥', l: '' }, { v: '🧊', l: '' }] }
        ];
      }
      const cur = pairs[(round - 1) % pairs.length];
      const opts = shuffle([
        { id: 'win', visual: cur.isShadow ? `<span class="shadow-emoji">${cur.ans}</span>` : cur.ans, label: cur.ansLabel },
        ...cur.others.map((o, idx) => ({
          id: `no-${idx}`,
          visual: cur.isShadow ? `<span class="shadow-emoji">${o.v}</span>` : o.v,
          label: o.l
        }))
      ]);
      renderChoiceGrid(
        cur.qLabel || game?.titles?.[lang],
        cur.q,
        opts,
        (opt, btn) => {
          if (opt.id === 'win') {
            btn.classList.add('is-correct');
            showFeedback(true);
            nextRoundOrWin();
          } else {
            sound.playOops();
            btn.classList.add('wobble');
            setTimeout(() => btn.classList.remove('wobble'), 400);
            showFeedback(false);
          }
        },
        cur.aLabel ?? null
      );
      return;
    }

    // 11. Sequence Tap 1->5 (#12 Puppy Path, #26 Star Constellations) — localized number glyphs!
    if (eng === 'puppy-path' || eng === 'star-connect') {
      const nums = [1, 2, 3, 4, 5];
      let nextExpected = 1;
      const icon = eng === 'puppy-path' ? '🐾' : '⭐';
      const seqStr = `${numGlyph(1)} → ${numGlyph(5)}`;
      const prompt = content.prompts.connectOrder.replace('{seq}', seqStr);
      container.innerHTML = `
        ${renderPromptBar(prompt, eng === 'puppy-path' ? '🐶' : '🌙')}
        <div class="sequence-arena">
          ${shuffle(nums)
            .map(
              (n) => `
            <button type="button" class="seq-stone" data-n="${n}">
              <span>${icon}</span>
              <strong>${numGlyph(n)}</strong>
            </button>
          `
            )
            .join('')}
        </div>
      `;
      const audioG1 = audioNumGlyph(1);
      const audioG5 = audioNumGlyph(5);
      const audioConnectPrompt =
        acontent?.prompts?.connectOrder && audioG1 && audioG5
          ? acontent.prompts.connectOrder.replace('{seq}', `${audioG1} → ${audioG5}`)
          : null;
      attachSpeak(prompt, audioConnectPrompt);
      container.querySelectorAll('.seq-stone').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = Number(btn.dataset.n);
          if (val === nextExpected) {
            sound.playNote(val - 1);
            const numAudio = audioNumWord(val);
            if (numAudio) sound.speak(numAudio, speakLang);
            btn.classList.add('is-done');
            nextExpected++;
            if (nextExpected > 5) {
              showFeedback(true);
              setTimeout(() => {
                sound.playFanfare();
                onComplete();
              }, 550);
            }
          } else if (!btn.classList.contains('is-done')) {
            sound.playOops();
            btn.classList.add('wobble');
            setTimeout(() => btn.classList.remove('wobble'), 400);
            showFeedback(false);
          }
        });
      });
      return;
    }

    // 12. Ice Cream Stack (#13)
    if (eng === 'ice-cream-stack') {
      const flavors = [
        { id: 'pink', color: '#F472B6', label: dict.colors.pink },
        { id: 'yellow', color: '#FDE047', label: dict.colors.yellow },
        { id: 'green', color: '#4ADE80', label: dict.colors.green }
      ];
      const order = shuffle(flavors);
      let step = 0;
      container.innerHTML = `
        ${renderPromptBar(game.titles[lang] || game.titles.en)}
        <div class="icecream-stage">
          <div class="order-card">
            ${order.map((f) => `<div class="scoop-mini" style="background:${f.color}"></div>`).join('')}
          </div>
          <div class="cone-build">
            <div class="built-scoops"></div>
            <div class="cone-triangle"></div>
          </div>
        </div>
        <div class="choice-grid">
          ${flavors
            .map(
              (f) => `
            <button type="button" class="choice-card" data-id="${f.id}">
              <span class="color-blob" style="background:${f.color}"></span>
              <span class="choice-label">${f.label}</span>
            </button>
          `
            )
            .join('')}
        </div>
      `;
      disableSpeakButton();
      const builtEl = container.querySelector('.built-scoops');
      container.querySelectorAll('.choice-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (btn.dataset.id === order[step].id) {
            sound.playPop();
            const scoop = document.createElement('div');
            scoop.className = 'scoop-mini';
            scoop.style.background = order[step].color;
            builtEl.prepend(scoop);
            step++;
            if (step === order.length) {
              showFeedback(true);
              nextRoundOrWin();
            }
          } else {
            sound.playOops();
            btn.classList.add('wobble');
            setTimeout(() => btn.classList.remove('wobble'), 400);
            showFeedback(false);
          }
        });
      });
      return;
    }

    // 13. Hatching Dino Egg (#14)
    if (eng === 'egg-hatch') {
      const targetTaps = round + 2;
      let taps = 0;
      const babies = ['🐣', '🦖', '🐉'];
      const prompt = content.prompts.tapEgg.replace('{n}', numGlyph(targetTaps));
      container.innerHTML = `
        ${renderPromptBar(prompt)}
        <div class="hatch-stage">
          <button type="button" class="egg-btn">🥚</button>
          <div class="tap-dots">
            ${Array.from({ length: targetTaps }).map(() => `<span class="tap-dot"></span>`).join('')}
          </div>
        </div>
      `;
      const audioTapGlyph = audioNumGlyph(targetTaps);
      const audioTapPrompt =
        acontent?.prompts?.tapEgg && audioTapGlyph
          ? acontent.prompts.tapEgg.replace('{n}', audioTapGlyph)
          : null;
      attachSpeak(prompt, audioTapPrompt);
      const eggBtn = container.querySelector('.egg-btn');
      const dots = container.querySelectorAll('.tap-dot');
      eggBtn.addEventListener('click', () => {
        if (taps >= targetTaps) return;
        sound.playPop();
        dots[taps].classList.add('filled');
        taps++;
        const numAudio = audioNumWord(taps);
        if (numAudio) sound.speak(numAudio, speakLang);
        eggBtn.classList.add('wobble');
        setTimeout(() => eggBtn.classList.remove('wobble'), 250);
        if (taps === targetTaps) {
          eggBtn.textContent = babies[(round - 1) % babies.length];
          showFeedback(true);
          nextRoundOrWin();
        }
      });
      return;
    }

    // 14. Meadow Xylophone (#16)
    if (eng === 'piano-meadow') {
      const keys = [
        { id: 0, color: '#EF4444' },
        { id: 1, color: '#3B82F6' },
        { id: 2, color: '#22C55E' },
        { id: 3, color: '#A855F7' }
      ];
      const melody = [0, 1, 2].map(() => Math.floor(Math.random() * 4));
      let userStep = 0;
      let canPlay = false;
      container.innerHTML = `
        ${renderPromptBar(content.prompts.listenXylo, '🎵')}
        <div class="xylo-row">
          ${keys
            .map(
              (k) => `
            <button type="button" class="xylo-key" data-k="${k.id}" style="background:${k.color}">🎵</button>
          `
            )
            .join('')}
        </div>
      `;
      disableSpeakButton();
      const keyEls = container.querySelectorAll('.xylo-key');
      melody.forEach((kIdx, i) => {
        const tId = setTimeout(() => {
          keyEls[kIdx]?.classList.add('is-lit');
          sound.playNote(kIdx);
          setTimeout(() => keyEls[kIdx]?.classList.remove('is-lit'), 320);
          if (i === melody.length - 1) canPlay = true;
        }, 450 * (i + 1));
        cleanupFns.push(() => clearTimeout(tId));
      });
      keyEls.forEach((btn) => {
        btn.addEventListener('click', () => {
          if (!canPlay) return;
          const k = Number(btn.dataset.k);
          sound.playNote(k);
          btn.classList.add('is-lit');
          setTimeout(() => btn.classList.remove('is-lit'), 220);
          if (k === melody[userStep]) {
            userStep++;
            if (userStep === melody.length) {
              canPlay = false;
              showFeedback(true);
              nextRoundOrWin();
            }
          } else {
            sound.playOops();
            userStep = 0;
            showFeedback(false);
          }
        });
      });
      return;
    }

    // 15. Traffic Light (#21)
    if (eng === 'traffic-light') {
      const states = [
        { light: 'green', color: '#22C55E', emoji: '🚌💨', label: dict.colors.green, audioLabel: adict?.colors?.green ?? null },
        { light: 'red', color: '#EF4444', emoji: '🛑', label: dict.colors.red, audioLabel: adict?.colors?.red ?? null },
        { light: 'yellow', color: '#FACC15', emoji: '⚠️', label: dict.colors.yellow, audioLabel: adict?.colors?.yellow ?? null }
      ];
      const cur = states[(round - 1) % states.length];
      renderChoiceGrid(
        cur.label,
        `<span class="traffic-dot" style="background:${cur.color}"></span>`,
        shuffle(states).map((s) => ({
          id: s.light,
          bg: s.color,
          visual: s.emoji,
          label: s.label
        })),
        (opt, btn) => {
          if (opt.id === cur.light) {
            btn.classList.add('is-correct');
            showFeedback(true);
            nextRoundOrWin();
          } else {
            sound.playOops();
            btn.classList.add('wobble');
            setTimeout(() => btn.classList.remove('wobble'), 400);
            showFeedback(false);
          }
        },
        cur.audioLabel
      );
      return;
    }

    // 16. Color Mixing Lab (#25)
    if (eng === 'color-mix') {
      const mixes = [
        { a: 'red', b: 'yellow', ans: 'orange' },
        { a: 'blue', b: 'yellow', ans: 'green' },
        { a: 'red', b: 'blue', ans: 'purple' }
      ];
      const cur = mixes[(round - 1) % mixes.length];
      const choices = shuffle(['orange', 'green', 'purple']);
      const audioColorA = adict?.colors?.[cur.a];
      const audioColorB = adict?.colors?.[cur.b];
      const audioMixPrompt =
        audioColorA && audioColorB ? `${audioColorA} + ${audioColorB} = ?` : null;
      renderChoiceGrid(
        `${dict.colors[cur.a]} + ${dict.colors[cur.b]} = ?`,
        `<span class="mix-blobs"><span class="mini-dot" style="background:${COLOR_HEX[cur.a]}"></span> + <span class="mini-dot" style="background:${COLOR_HEX[cur.b]}"></span></span>`,
        choices.map((c) => ({
          id: c,
          bg: COLOR_HEX[c],
          visual: `<span class="color-blob" style="background:${COLOR_HEX[c]}"></span>`,
          label: dict.colors[c]
        })),
        (opt, btn) => {
          if (opt.id === cur.ans) {
            btn.classList.add('is-correct');
            showFeedback(true);
            nextRoundOrWin();
          } else {
            sound.playOops();
            btn.classList.add('wobble');
            setTimeout(() => btn.classList.remove('wobble'), 400);
            showFeedback(false);
          }
        },
        audioMixPrompt
      );
      return;
    }

    // 17. Mirror Butterfly (#29)
    if (eng === 'butterfly-mirror') {
      const patterns = ['🌟', '💖', '🌸'];
      const target = patterns[(round - 1) % patterns.length];
      renderChoiceGrid(
        content.prompts.matchMirror,
        `🦋`,
        shuffle(patterns).map((p) => ({
          id: p,
          visual: `<span class="wing-preview">${target} | ${p}</span>`
        })),
        (opt, btn) => {
          if (opt.id === target) {
            btn.classList.add('is-correct');
            showFeedback(true);
            nextRoundOrWin();
          } else {
            sound.playOops();
            btn.classList.add('wobble');
            setTimeout(() => btn.classList.remove('wobble'), 400);
            showFeedback(false);
          }
        },
        acontent?.prompts?.matchMirror ?? null
      );
      return;
    }

    // 18. Bedtime Owl (#30)
    if (eng === 'bedtime-owl') {
      const steps = [
        { q: '💡', prompt: content.prompts.bedtime1, audioPrompt: acontent?.prompts?.bedtime1 ?? null, ans: '🌙', ansLabel: content.words.moon, others: [{ v: '☀️', l: content.words.sun }, { v: '💡', l: content.words.lamp }] },
        { q: '🦉', prompt: content.prompts.bedtime2, audioPrompt: acontent?.prompts?.bedtime2 ?? null, ans: '🛏️', ansLabel: content.words.bed, others: [{ v: '🚗', l: content.words.car }, { v: '⚽', l: '' }] },
        { q: '🐑', prompt: content.prompts.bedtime3, audioPrompt: acontent?.prompts?.bedtime3 ?? null, ans: '💤', ansLabel: content.words.sleep, others: [{ v: '🚀', l: content.words.rocket }, { v: '🎺', l: '' }] }
      ];
      const cur = steps[(round - 1) % steps.length];
      renderChoiceGrid(
        cur.prompt,
        cur.q,
        shuffle([
          { id: 'win', visual: cur.ans, label: cur.ansLabel },
          ...cur.others.map((o, i) => ({ id: `no-${i}`, visual: o.v, label: o.l }))
        ]),
        (opt, btn) => {
          if (opt.id === 'win') {
            btn.classList.add('is-correct');
            showFeedback(true);
            nextRoundOrWin();
          } else {
            sound.playOops();
            btn.classList.add('wobble');
            setTimeout(() => btn.classList.remove('wobble'), 400);
            showFeedback(false);
          }
        },
        cur.audioPrompt
      );
      return;
    }
  }

  setRound(1);
  renderRound();
  return () => {
    disposed = true;
    pendingTimers.forEach((timer) => clearTimeout(timer));
    pendingTimers.clear();
    clearStage();
  };
}
