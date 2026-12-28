import './style.css';
import { LANGUAGES, t, pl, wr, gc } from './i18n.js';
import { GAMES } from './games.js';
import { sound } from './audio.js';
import { mountGame } from './engines.js';

const STORAGE_UNLOCKED = 'lsg_unlocked_ids';
const STORAGE_STARS = 'lsg_stars';
const STORAGE_LANG = 'lsg_lang';
const SESSION_PARENT_OK = 'lsg_parent_ok';

const state = {
  lang: localStorage.getItem(STORAGE_LANG) || 'en',
  parentVerified: sessionStorage.getItem(SESSION_PARENT_OK) === 'true',
  page: 0,
  activeGameId: null,
  stars: Number(localStorage.getItem(STORAGE_STARS) || 0),
  unlockedIds: new Set(JSON.parse(localStorage.getItem(STORAGE_UNLOCKED) || '[]')),
  cleanupGame: null,
  gateA: 3 + Math.floor(Math.random() * 4),
  gateB: 2 + Math.floor(Math.random() * 4)
};

const app = document.getElementById('app');

function isUnlocked(game) {
  return game.free || state.unlockedIds.has(game.id);
}

function allPaidUnlocked() {
  return GAMES.filter((g) => !g.free).every((g) => state.unlockedIds.has(g.id));
}

function saveUnlocked() {
  localStorage.setItem(STORAGE_UNLOCKED, JSON.stringify([...state.unlockedIds]));
}

function setLanguage(code) {
  state.lang = code;
  localStorage.setItem(STORAGE_LANG, code);
  const langObj = LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
  document.documentElement.lang = langObj.code;
  document.documentElement.dir = langObj.dir;
  render();
}

function meadowSvg() {
  return `
    <div class="meadow-bg" aria-hidden="true">
      <svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#B5E6FF"/>
            <stop offset="100%" stop-color="#E6F8FF"/>
          </linearGradient>
        </defs>
        <rect width="1200" height="720" fill="url(#skyGrad)"/>
        <g fill="#FFFFFF" opacity="0.85">
          <ellipse cx="180" cy="95" rx="68" ry="28"/>
          <ellipse cx="220" cy="85" rx="46" ry="24"/>
          <ellipse cx="760" cy="110" rx="75" ry="26"/>
          <ellipse cx="810" cy="98" rx="48" ry="22"/>
        </g>
        <path d="M-40 310 Q280 210 640 300 T1240 270 L1240 720 L-40 720 Z" fill="#BCE367"/>
        <path d="M-40 380 Q340 310 740 390 T1240 350 L1240 720 L-40 720 Z" fill="#A5D854"/>
        <path d="M1080 340 Q1075 180 1130 90 L1170 90 Q1135 210 1140 340 Z" fill="#A0673B"/>
        <circle cx="1070" cy="95" r="85" fill="#7ED356"/>
        <circle cx="1150" cy="70" r="95" fill="#6AC447"/>
        <circle cx="995" cy="75" r="65" fill="#8BE062"/>
        <ellipse cx="1095" cy="635" rx="115" ry="52" fill="#E69A54" stroke="#C57732" stroke-width="5"/>
        <ellipse cx="1095" cy="630" rx="92" ry="38" fill="#FDE6B0"/>
      </svg>
    </div>
  `;
}

function renderLearningRoad() {
  const milestones = [
    { stars: 5, icon: '🌱' },
    { stars: 15, icon: '🧭' },
    { stars: 30, icon: '🧱' },
    { stars: 60, icon: '🌟' },
    { stars: 90, icon: '🏡' }
  ];
  const names = wr(state.lang, 'milestones');
  const maxStars = 90;
  const pct = Math.min(100, Math.round((state.stars / maxStars) * 100));
  const glyphs = gc(state.lang).numGlyphs;
  const formatNum = (num) => String(num).split('').map((d) => glyphs[Number(d)] ?? d).join('');

  return `
    <section class="learning-road" aria-label="${wr(state.lang, 'roadTitle')}">
      <div class="road-header">
        <span class="road-title">🗺️ ${wr(state.lang, 'roadTitle')}</span>
        <span class="road-goal">${wr(state.lang, 'roadGoal')}</span>
      </div>
      <div class="road-track">
        <div class="road-fill" style="width:${pct}%"></div>
        <div class="road-steps">
          ${milestones
            .map((m, i) => {
              const reached = state.stars >= m.stars;
              return `
                <div class="road-stop ${reached ? 'is-reached' : ''}">
                  <span class="stop-dot">${m.icon}</span>
                  <span class="stop-name">${names[i]}</span>
                  <span class="stop-stars">${formatNum(m.stars)}⭐</span>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderWelcomePage() {
  const glyphs = gc(state.lang).numGlyphs;
  const aGlyph = glyphs[state.gateA] ?? state.gateA;
  const bGlyph = glyphs[state.gateB] ?? state.gateB;

  return `
    <main class="welcome-main">
      <div class="welcome-card">
        <div class="welcome-hero">
          <img src="${(import.meta.env && import.meta.env.BASE_URL) || '/'}hero-meadow.jpg" alt="${pl(state.lang, 'brandName')}" class="hero-img" />
          <div class="hero-badge-row">
            <span class="title-pill">🌱 ${pl(state.lang, 'brandName')} <span class="age-chip">${pl(state.lang, 'tagline')}</span></span>
          </div>
        </div>

        <div class="welcome-body">
          <h1 class="welcome-title">${wr(state.lang, 'welcomeTitle')}</h1>
          <p class="welcome-sub">${wr(state.lang, 'welcomeSub')}</p>

          ${renderLearningRoad()}

          <div class="welcome-step">
            <label class="step-label" for="welcome-lang">${wr(state.lang, 'chooseLang')}</label>
            <div class="welcome-lang-row">
              <div class="lang-select-wrap">
                <select id="welcome-lang" class="lang-select">
                  ${LANGUAGES.map(
                    (l) => `<option value="${l.code}" ${l.code === state.lang ? 'selected' : ''}>${l.flag} ${l.native}</option>`
                  ).join('')}
                </select>
                <span class="lang-caret" aria-hidden="true">▼</span>
              </div>
              <button type="button" id="btn-test-voice" class="pill-btn">🔊 ${pl(state.lang, 'voiceTest')}</button>
            </div>
          </div>

          <div class="welcome-step">
            <label class="step-label" for="welcome-gate-input">${wr(state.lang, 'adultCheck')}</label>
            <div class="adult-gate-row">
              <span class="gate-problem">${aGlyph} + ${bGlyph} = ?</span>
              <input type="number" inputmode="numeric" id="welcome-gate-input" class="gate-input" placeholder="${t(state.lang, 'gatePlaceholder')}" />
              <button type="button" id="btn-enter-app" class="pill-btn is-gold">${wr(state.lang, 'enterBtn')}</button>
            </div>
            <p class="gate-error" id="welcome-gate-error" aria-live="polite"></p>
          </div>

          <div class="welcome-footer">
            <button type="button" id="btn-parents" class="pill-btn">🛡️ ${pl(state.lang, 'parentsBtn')}</button>
          </div>
        </div>
      </div>
    </main>
  `;
}

function renderHubTopBar() {
  return `
    <header class="top-bar">
      <div class="top-left">
        <button type="button" id="btn-sound" class="circle-icon-btn" aria-label="${sound.muted ? t(state.lang, 'soundOff') : t(state.lang, 'soundOn')}">${sound.muted ? '🔇' : '🔊'}</button>
      </div>

      <h1 class="title-pill">
        <span>🌱 ${pl(state.lang, 'brandName')}</span>
      </h1>

      <div class="top-right">
        <span class="pill-btn is-stars" aria-label="${t(state.lang, 'starsLabel')}">⭐ <strong id="star-count">${state.stars}</strong></span>
        ${
          !allPaidUnlocked()
            ? `<button type="button" id="btn-unlock-all" class="pill-btn is-gold">🔓 ${t(state.lang, 'unlockAllBtn')}</button>`
            : ''
        }
        <button type="button" id="btn-parent-setup" class="circle-icon-btn is-subtle" aria-label="${pl(state.lang, 'parentsBtn')}" title="${pl(state.lang, 'parentsBtn')}">⚙️</button>
      </div>
    </header>
  `;
}

function renderHub() {
  const perPage = 15;
  const totalPages = Math.ceil(GAMES.length / perPage);
  const start = state.page * perPage;
  const pageGames = GAMES.slice(start, start + perPage);

  return `
    ${renderHubTopBar()}
    <main class="hub-main">
      ${renderLearningRoad()}
      <section class="games-grid" aria-label="${pl(state.lang, 'brandName')}">
        ${pageGames
          .map((g) => {
            const unlocked = isUnlocked(g);
            const title = g.titles[state.lang] || g.titles.en;
            return `
              <button type="button" class="game-tile ${unlocked ? '' : 'is-locked'}" data-game-id="${g.id}" style="--ring-color:${g.ring}">
                <div class="medallion-wrap">
                  <div class="medallion">
                    ${g.iconSvg}
                    ${
                      !unlocked
                        ? `<span class="padlock-overlay" aria-hidden="true"><span class="padlock-badge">🔒</span></span>`
                        : ''
                    }
                  </div>
                  ${g.free ? `<span class="tile-badge is-free">${t(state.lang, 'freeBadge')}</span>` : ''}
                </div>
                <span class="tile-title">${title}</span>
              </button>
            `;
          })
          .join('')}
      </section>

      <nav class="pagination-bar" aria-label="${t(state.lang, 'pageLabel')}">
        <button type="button" id="prev-page" class="page-arrow" ${state.page === 0 ? 'disabled' : ''} aria-label="Previous page">◀</button>
        <div class="page-dots">
          ${Array.from({ length: totalPages })
            .map(
              (_, idx) => `
            <button type="button" class="page-dot ${idx === state.page ? 'is-active' : ''}" data-page="${idx}" aria-label="${t(state.lang, 'pageLabel')} ${idx + 1}"></button>
          `
            )
            .join('')}
        </div>
        <button type="button" id="next-page" class="page-arrow" ${state.page === totalPages - 1 ? 'disabled' : ''} aria-label="Next page">▶</button>
      </nav>
    </main>
  `;
}

// Distraction-free child game view: ONLY the game is shown (no rules, no languages, no extra banners)
function renderGameShell() {
  return `
    <main class="game-screen is-pure-game">
      <div class="game-card-shell">
        <div class="game-header-strip">
          <button type="button" id="btn-back" class="circle-icon-btn" aria-label="${t(state.lang, 'backHome')}">⬅️</button>
          <div class="round-pills" id="round-pills">
            <span class="round-dot is-active"></span>
            <span class="round-dot"></span>
            <span class="round-dot"></span>
          </div>
          <button type="button" id="btn-sound-game" class="circle-icon-btn" aria-label="${sound.muted ? t(state.lang, 'soundOff') : t(state.lang, 'soundOn')}">${sound.muted ? '🔇' : '🔊'}</button>
        </div>
        <div class="game-stage" id="game-stage"></div>
      </div>
    </main>
  `;
}

function renderDialogs() {
  return `
    <dialog id="paywall-dialog" aria-labelledby="paywall-title" closedby="any">
      <div class="modal-stack" id="paywall-content"></div>
    </dialog>
    <dialog id="parents-dialog" aria-labelledby="parents-title" closedby="any">
      <div class="modal-stack" id="parents-content"></div>
    </dialog>
  `;
}

function openPaywall(targetGame = null) {
  const dialog = document.getElementById('paywall-dialog');
  const content = document.getElementById('paywall-content');
  if (!dialog || !content) return;

  const a = 2 + Math.floor(Math.random() * 5);
  const b = 1 + Math.floor(Math.random() * 4);
  const expected = a + b;

  content.innerHTML = `
    <h1 id="paywall-title" class="modal-title">🔒 ${t(state.lang, 'gateTitle')}</h1>
    <p class="modal-desc">${t(state.lang, 'gateDesc')}</p>
    <div class="gate-problem">${a} + ${b} = ?</div>
    <input type="number" inputmode="numeric" id="gate-answer" class="gate-input" placeholder="${t(state.lang, 'gatePlaceholder')}" autofocus />
    <p class="gate-error" id="gate-error" aria-live="polite"></p>
    ${
      targetGame
        ? `<button type="button" id="unlock-single-btn" class="modal-btn is-primary">${t(state.lang, 'unlockSingleBtn')}</button>`
        : ''
    }
    <button type="button" id="unlock-all-modal-btn" class="modal-btn is-gold">${t(state.lang, 'unlockAllBtnModal')}</button>
    <p class="demo-note">${t(state.lang, 'unlockDemoNote')}</p>
    <button type="button" id="close-paywall-btn" class="modal-btn is-ghost">${t(state.lang, 'cancel')}</button>
  `;

  const input = document.getElementById('gate-answer');
  const err = document.getElementById('gate-error');

  function verifyGate() {
    if (Number(input.value) === expected) return true;
    sound.playOops();
    err.textContent = t(state.lang, 'gateWrong');
    input.focus();
    return false;
  }

  document.getElementById('unlock-single-btn')?.addEventListener('click', () => {
    if (!verifyGate()) return;
    state.unlockedIds.add(targetGame.id);
    saveUnlocked();
    sound.playFanfare();
    dialog.close();
    state.activeGameId = targetGame.id;
    render();
  });

  document.getElementById('unlock-all-modal-btn').addEventListener('click', () => {
    if (!verifyGate()) return;
    GAMES.forEach((g) => state.unlockedIds.add(g.id));
    saveUnlocked();
    sound.playFanfare();
    dialog.close();
    if (targetGame) state.activeGameId = targetGame.id;
    render();
  });

  document.getElementById('close-paywall-btn').addEventListener('click', () => {
    dialog.close();
  });

  dialog.showModal();
}

function openParentsModal() {
  const dialog = document.getElementById('parents-dialog');
  const content = document.getElementById('parents-content');
  if (!dialog || !content) return;

  const diag = sound.getVoiceDiagnostics();
  const bullets = pl(state.lang, 'legalBullets');

  content.innerHTML = `
    <h1 id="parents-title" class="modal-title">🛡️ ${pl(state.lang, 'legalTitle')}</h1>
    <p class="modal-desc">${pl(state.lang, 'legalSummary')}</p>
    <ul class="legal-list">
      ${bullets.map((b) => `<li>${b}</li>`).join('')}
    </ul>
    <div class="voice-box">
      <h2 class="voice-title">🔊 ${pl(state.lang, 'voiceTitle')}</h2>
      <div class="voice-grid">
        ${diag
          .map(
            (v) => `
          <div class="voice-row">
            <span class="voice-lang">${v.flag} ${v.native}</span>
            <span class="voice-status ${v.hasNativeVoice ? 'is-ok' : 'is-fallback'}">${v.hasNativeVoice ? `✓ ${pl(state.lang, 'voiceReady')}` : `🔔 ${pl(state.lang, 'voiceFallback')}`}</span>
            <button type="button" class="voice-test-btn" data-lang="${v.code}">${pl(state.lang, 'voiceTest')}</button>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
    <button type="button" id="reset-local-btn" class="modal-btn is-ghost">🗑️ ${pl(state.lang, 'resetBtn')}</button>
    <p class="demo-note" id="reset-status" aria-live="polite"></p>
    <button type="button" id="close-parents-btn" class="modal-btn is-primary">${t(state.lang, 'cancel')}</button>
  `;

  content.querySelectorAll('.voice-test-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.lang;
      sound.speak(pl(code, 'voiceSample'), code);
    });
  });

  document.getElementById('reset-local-btn')?.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_UNLOCKED);
    localStorage.removeItem(STORAGE_STARS);
    state.unlockedIds = new Set();
    state.stars = 0;
    const status = document.getElementById('reset-status');
    if (status) status.textContent = pl(state.lang, 'resetConfirm');
  });

  document.getElementById('close-parents-btn')?.addEventListener('click', () => {
    dialog.close();
    render();
  });

  dialog.showModal();
}

function showVictory(game) {
  state.stars += 3;
  localStorage.setItem(STORAGE_STARS, String(state.stars));

  const stage = document.getElementById('game-stage');
  if (!stage) return;

  const nextIdx = GAMES.findIndex((g) => g.id === game.id) + 1;
  const nextGame = nextIdx < GAMES.length ? GAMES[nextIdx] : GAMES[0];

  stage.innerHTML = `
    <div class="victory-box">
      <div class="victory-stars">⭐⭐⭐</div>
      <h2 class="modal-title">${t(state.lang, 'greatJob')}</h2>
      <div class="victory-actions">
        <button type="button" id="btn-replay" class="pill-btn is-gold">🔄 ${t(state.lang, 'playAgain')}</button>
        <button type="button" id="btn-next-game" class="pill-btn">➡️ ${t(state.lang, 'nextGame')}</button>
        <button type="button" id="btn-home-win" class="pill-btn">🏡 ${t(state.lang, 'backHome')}</button>
      </div>
    </div>
  `;

  document.getElementById('btn-replay').addEventListener('click', () => render());
  document.getElementById('btn-home-win').addEventListener('click', () => {
    state.activeGameId = null;
    render();
  });
  document.getElementById('btn-next-game').addEventListener('click', () => {
    if (isUnlocked(nextGame)) {
      state.activeGameId = nextGame.id;
      render();
    } else {
      state.activeGameId = null;
      render();
      openPaywall(nextGame);
    }
  });
}

function render() {
  if (state.cleanupGame) {
    state.cleanupGame();
    state.cleanupGame = null;
  }

  const activeGame = state.activeGameId ? GAMES.find((g) => g.id === state.activeGameId) : null;

  let bodyHtml = '';
  if (!state.parentVerified) {
    bodyHtml = renderWelcomePage();
  } else if (activeGame) {
    bodyHtml = renderGameShell();
  } else {
    bodyHtml = renderHub();
  }

  app.innerHTML = `
    <div class="app-shell">
      ${meadowSvg()}
      ${bodyHtml}
      ${renderDialogs()}
    </div>
  `;

  // === WELCOME PAGE EVENTS ===
  if (!state.parentVerified) {
    document.getElementById('welcome-lang')?.addEventListener('change', (e) => {
      setLanguage(e.target.value);
    });

    document.getElementById('btn-test-voice')?.addEventListener('click', () => {
      sound.speak(pl(state.lang, 'voiceSample'), state.lang);
    });

    document.getElementById('btn-parents')?.addEventListener('click', () => {
      openParentsModal();
    });

    const enterBtn = document.getElementById('btn-enter-app');
    const gateInput = document.getElementById('welcome-gate-input');
    const gateErr = document.getElementById('welcome-gate-error');

    const tryEnter = () => {
      if (Number(gateInput?.value) === state.gateA + state.gateB) {
        sound.playSuccess();
        state.parentVerified = true;
        sessionStorage.setItem(SESSION_PARENT_OK, 'true');
        render();
      } else {
        sound.playOops();
        if (gateErr) gateErr.textContent = t(state.lang, 'gateWrong');
        gateInput?.focus();
      }
    };

    enterBtn?.addEventListener('click', tryEnter);
    gateInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') tryEnter();
    });
    return;
  }

  // === GAME VIEW EVENTS (Distraction-free) ===
  if (activeGame) {
    document.getElementById('btn-back')?.addEventListener('click', () => {
      sound.stopSpeech();
      state.activeGameId = null;
      render();
    });
    document.getElementById('btn-sound-game')?.addEventListener('click', () => {
      sound.toggleMute();
      const btn = document.getElementById('btn-sound-game');
      if (btn) btn.textContent = sound.muted ? '🔇' : '🔊';
    });

    const stage = document.getElementById('game-stage');
    const dots = document.querySelectorAll('#round-pills .round-dot');
    state.cleanupGame = mountGame({
      game: activeGame,
      lang: state.lang,
      container: stage,
      onRoundProgress: (r) => {
        dots.forEach((d, idx) => {
          d.classList.toggle('is-done', idx < r - 1);
          d.classList.toggle('is-active', idx === r - 1);
        });
      },
      onComplete: () => {
        dots.forEach((d) => {
          d.classList.remove('is-active');
          d.classList.add('is-done');
        });
        showVictory(activeGame);
      }
    });
    return;
  }

  // === HUB VIEW EVENTS (No rules, no language selector) ===
  document.getElementById('btn-sound')?.addEventListener('click', () => {
    sound.toggleMute();
    render();
  });

  document.getElementById('btn-unlock-all')?.addEventListener('click', () => {
    openPaywall(null);
  });

  document.getElementById('btn-parent-setup')?.addEventListener('click', () => {
    state.parentVerified = false;
    sessionStorage.removeItem(SESSION_PARENT_OK);
    state.gateA = 3 + Math.floor(Math.random() * 4);
    state.gateB = 2 + Math.floor(Math.random() * 4);
    render();
  });

  document.querySelectorAll('.game-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      const id = Number(tile.dataset.gameId);
      const game = GAMES.find((g) => g.id === id);
      if (!game) return;
      sound.playPop();
      if (isUnlocked(game)) {
        state.activeGameId = game.id;
        render();
      } else {
        openPaywall(game);
      }
    });
  });

  document.getElementById('prev-page')?.addEventListener('click', () => {
    if (state.page > 0) {
      state.page--;
      render();
    }
  });

  document.getElementById('next-page')?.addEventListener('click', () => {
    if (state.page < 1) {
      state.page++;
      render();
    }
  });

  document.querySelectorAll('.page-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      state.page = Number(dot.dataset.page);
      render();
    });
  });
}

setLanguage(state.lang);
