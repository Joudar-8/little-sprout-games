import './style.css';
import './firebase.js'; // Bootstrap module is inert until the emulator is explicitly initialized.
import {
  LANGUAGES,
  AGE_LEVELS,
  CATEGORIES,
  t,
  pl,
  wr,
  ps,
  gc,
  normalizeLang,
  getLangMeta
} from './i18n.js';
import { GAMES, resolveGameTitle, resolveGameSkill } from './games.js';
import { sound } from './audio.js';
import { mountGame } from './engines.js';
import { store } from './store.js';
import { PRODUCTS, executePurchase } from './billing.js';
import { BEYOND_SCREEN_ACTIVITIES, getBeyondActivityText } from './beyondScreen.js';
import { STORIES, getStoryTitle, getStoryPageText, getStoryPageImageAlt, getStoryEndMatter, isStoryAvailable } from './stories.js';
import { renderParentDashboard, bindParentDashboardEvents } from './parentDashboard.js';
import { escapeHtml } from './utils.js';
import { registerParentCredentials, signInParentCredentials, resendParentVerificationEmail, requestParentPasswordReset, getSafeAuthErrorMessage } from './auth.js';
import { getCurrentParentIdentity, signOutParentAccount } from './auth.js';
import { ensureParentProfile, listParentChildProfiles, saveParentChildProfile } from './parentRepository.js';
import { persistRegisteredGameCompletion, recoverRegisteredGameCompletions } from './progressCompletion.js';
import { drainPendingLearningSessions } from './progressSync.js';
import { createProgressSyncLifecycle } from './progressSyncLifecycle.js';

const STORY_READER_LABELS = {
  'en-US': { anytime: 'Anytime', bedtime: 'Bedtime', takeaway: 'A little thought to keep', question: 'Talk about it together', objective: 'Learning idea' },
  'en-GB': { anytime: 'Anytime', bedtime: 'Bedtime', takeaway: 'A little thought to keep', question: 'Talk about it together', objective: 'Learning idea' },
  'fr-FR': { anytime: 'À tout moment', bedtime: 'Avant de dormir', takeaway: 'Une petite idée à garder', question: 'En parler ensemble', objective: 'Idée à découvrir' },
  'sk-SK': { anytime: 'Kedykoľvek', bedtime: 'Pred spaním', takeaway: 'Myšlienka na zapamätanie', question: 'Porozprávajte sa spolu', objective: 'Čo objavujeme' },
  'cs-CZ': { anytime: 'Kdykoli', bedtime: 'Před spaním', takeaway: 'Myšlenka k zapamatování', question: 'Povídejte si spolu', objective: 'Co objevujeme' },
  'de-DE': { anytime: 'Jederzeit', bedtime: 'Gute-Nacht-Modus', takeaway: 'Ein Gedanke zum Mitnehmen', question: 'Gemeinsam darüber sprechen', objective: 'Lernidee' },
  'hu-HU': { anytime: 'Bármikor', bedtime: 'Lefekvés előtt', takeaway: 'Egy gondolat útravalónak', question: 'Beszélgessetek róla', objective: 'A történet tanulsága' },
  ar: { anytime: 'في أي وقت', bedtime: 'وقت النوم', takeaway: 'فكرة جميلة نتذكرها', question: 'لنتحدث عنها معاً', objective: 'الفكرة التعليمية' }
};

const state = {
  uiLang: normalizeLang(store.getActiveChild()?.interface_language || localStorage.getItem('lsg_lang') || 'en-US'),
  entryMode: 'choose', // 'choose' | 'register' | 'verify' | 'signin' | 'new_child'
  pendingEmail: '',
  hubTab: 'games', // 'games' | 'stories' | 'beyond'
  categoryFilter: 'all',
  page: 0,
  activeGameId: null,
  gameStartTime: 0,
  completionInProgress: false,
  completionSaveWarning: false,
  activeStoryId: null,
  storyPage: 0,
  storyMode: 'anytime',
  inParentDashboard: false,
  parentTab: 'profiles',
  parentVerified: false,
  cleanupGame: null
};

const app = document.getElementById('app');
let activeParentIdentity = null;

const disposeProgressSyncLifecycle = createProgressSyncLifecycle({
  getIdentity: () => activeParentIdentity,
  getStore: () => store,
  sync: (identity, currentStore) => scheduleRegisteredProgressSync(identity, currentStore)
});

function syncDocumentLang(langCode) {
  const meta = getLangMeta(langCode);
  state.uiLang = meta.code;
  localStorage.setItem('lsg_lang', meta.code);
  document.documentElement.lang = meta.code;
  document.documentElement.dir = meta.dir;
}

function getActiveChild() {
  return store.getActiveChild();
}

function scheduleRegisteredProgressSync(identity, currentStore = store) {
  void drainPendingLearningSessions({ identity, store: currentStore }).then((result) => {
    if (result.accepted || result.rejected || result.pending) {
      console.info('Learning progress sync result:', result);
    }
  }).catch((error) => {
    // Local progress remains durable in IndexedDB; the next authenticated
    // startup or retry window can safely submit the same event ID again.
    console.warn('Learning progress remains queued for cloud sync:', error?.message || error);
  });
}

function isGamePlayable(game, child) {
  const learnLang = child?.learning_language || state.uiLang;
  return store.isGameUnlockedForLanguage(game, learnLang);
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

function renderLearningRoad(stars = 0) {
  const milestones = [
    { stars: 5, icon: '🌱' },
    { stars: 15, icon: '🧭' },
    { stars: 30, icon: '🧱' },
    { stars: 60, icon: '🌟' },
    { stars: 90, icon: '🏡' }
  ];
  const names = wr(state.uiLang, 'milestones');
  const maxStars = 90;
  const pct = Math.min(100, Math.round((stars / maxStars) * 100));
  const glyphs = gc(state.uiLang).numGlyphs;
  const formatNum = (num) => String(num).split('').map((d) => glyphs[Number(d)] ?? d).join('');

  return `
    <section class="learning-road" aria-label="${wr(state.uiLang, 'roadTitle')}">
      <div class="road-header">
        <span class="road-title">🗺️ ${wr(state.uiLang, 'roadTitle')}</span>
        <span class="road-goal">${wr(state.uiLang, 'roadGoal')}</span>
      </div>
      <div class="road-track">
        <div class="road-fill" style="width:${pct}%"></div>
        <div class="road-steps">
          ${milestones
            .map((m, i) => {
              const reached = stars >= m.stars;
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

function renderEntryScreen() {
  const lang = state.uiLang;
  const levelsObj = ps(lang, 'levels');
  const children = store.getChildren();

  let formBlock = '';
  if (state.entryMode === 'choose') {
    formBlock = `
      <div class="entry-options">
        ${
          children.length > 0
            ? `<div class="profile-picker">
                <h3>${ps(lang, 'selectProfileTitle')}</h3>
                <div class="profile-chips">
                  ${children
                    .map((c) => {
                      const lvl = levelsObj[c.age_level] || levelsObj[1];
                      return `<button type="button" class="pill-btn is-gold pick-existing-child" data-cid="${escapeHtml(c.child_id)}">🌱 ${escapeHtml(c.nickname)} (${escapeHtml(lvl.name)})</button>`;
                    })
                    .join('')}
                </div>
              </div>`
            : ''
        }
        <button type="button" id="btn-guest-mode" class="modal-btn is-primary">🌱 ${ps(lang, 'continueGuest')}</button>
        <p class="demo-note">${ps(lang, 'guestNote')}</p>
        <div class="entry-auth-row">
          <button type="button" id="btn-open-register" class="pill-btn is-gold">✉️ ${ps(lang, 'registerParent')}</button>
          <button type="button" id="btn-open-signin" class="pill-btn">🔑 ${ps(lang, 'signInParent')}</button>
        </div>
      </div>
    `;
  } else if (state.entryMode === 'register') {
    formBlock = `
      <form id="register-form" class="auth-form">
        <h3>${ps(lang, 'registerParent')}</h3>
        <label>${ps(lang, 'parentEmailLabel')}
          <input type="email" id="reg-email" placeholder="${ps(lang, 'parentEmailPlaceholder')}" required />
        </label>
        <label>${ps(lang, 'parentPasswordLabel')}
          <input type="password" id="reg-pass" minlength="6" required />
        </label>
        <label class="checkbox-row">
          <input type="checkbox" id="reg-terms" required />
          <span>${ps(lang, 'acceptTermsLabel')}</span>
        </label>
        <p class="gate-error" id="auth-error" aria-live="polite"></p>
        <div class="entry-auth-row">
          <button type="submit" class="pill-btn is-gold">${ps(lang, 'createAndSendVerification')}</button>
          <button type="button" id="btn-auth-back" class="pill-btn">${ps(lang, 'backBtn')}</button>
        </div>
      </form>
    `;
  } else if (state.entryMode === 'verify') {
    formBlock = `
      <form id="verify-form" class="auth-form">
        <h3>${ps(lang, 'verifyEmailTitle')}</h3>
        <p class="demo-note">${ps(lang, 'verifyEmailInstructions')}</p>
        <label>${ps(lang, 'parentEmailForVerification')}
          <input type="email" id="verify-email" value="${escapeHtml(state.pendingEmail)}" readonly />
        </label>
        <label>${ps(lang, 'parentPasswordLabel')}
          <input type="password" id="verify-pass" minlength="6" required />
        </label>
        <p class="gate-error" id="auth-error" aria-live="polite"></p>
        <div class="entry-auth-row">
          <button type="submit" class="pill-btn is-gold">${ps(lang, 'resendVerificationBtn')}</button>
          <button type="button" id="btn-verified-continue" class="pill-btn">${ps(lang, 'verifiedContinueBtn')}</button>
          <button type="button" id="btn-auth-back" class="pill-btn">${ps(lang, 'backBtn')}</button>
        </div>
      </form>
    `;
  } else if (state.entryMode === 'signin') {
    formBlock = `
      <form id="signin-form" class="auth-form">
        <h3>${ps(lang, 'signInBtn')}</h3>
        ${store.db.guestParentAccount ? `<p class="demo-note">${ps(lang, 'guestProgressSeparateNotice')}</p>` : ''}
        <label>${ps(lang, 'parentEmailLabel')}
          <input type="email" id="signin-email" value="${escapeHtml(state.pendingEmail)}" placeholder="${ps(lang, 'parentEmailPlaceholder')}" required />
        </label>
        <label>${ps(lang, 'parentPasswordLabel')}
          <input type="password" id="signin-pass" required />
        </label>
        <p class="gate-error" id="auth-error" aria-live="polite"></p>
        <div class="entry-auth-row">
          <button type="submit" class="pill-btn is-gold">${ps(lang, 'signInBtn')}</button>
          <button type="button" id="btn-password-reset" class="pill-btn">${ps(lang, 'forgotPasswordBtn')}</button>
          <button type="button" id="btn-auth-back" class="pill-btn">${ps(lang, 'backBtn')}</button>
        </div>
      </form>
    `;
  } else if (state.entryMode === 'new_child') {
    formBlock = `
      <form id="onboarding-child-form" class="auth-form">
        <h3>${ps(lang, 'createProfileTitle')}</h3>
        <label>${ps(lang, 'childNicknameLabel')}
          <input type="text" id="onb-nick" placeholder="${ps(lang, 'childNicknamePlaceholder')}" maxlength="24" required />
        </label>
        <label>${ps(lang, 'ageLevelLabel')}
          <select id="onb-level">
            ${AGE_LEVELS.map((al) => `<option value="${al.id}">${al.icon} ${escapeHtml(levelsObj[al.id].name)} (${escapeHtml(levelsObj[al.id].ages)}) — ${escapeHtml(levelsObj[al.id].desc)}</option>`).join('')}
          </select>
        </label>
        <p class="demo-note">${ps(lang, 'langIndependenceHint')}</p>
        <div class="pd-form-grid">
          <label>${ps(lang, 'interfaceLangLabel')}
            <select id="onb-lang-i">
              ${LANGUAGES.map((l) => `<option value="${l.code}" ${l.code === lang ? 'selected' : ''}>${l.flag} ${l.native}</option>`).join('')}
            </select>
          </label>
          <label>${ps(lang, 'learningLangLabel')}
            <select id="onb-lang-l">
              ${LANGUAGES.map((l) => `<option value="${l.code}" ${l.code === lang ? 'selected' : ''}>${l.flag} ${l.native}</option>`).join('')}
            </select>
          </label>
          <label>${ps(lang, 'audioLangLabel')}
            <select id="onb-lang-a">
              ${LANGUAGES.map((l) => `<option value="${l.code}" ${l.code === lang ? 'selected' : ''}>${l.flag} ${l.native}</option>`).join('')}
            </select>
          </label>
        </div>
        <button type="submit" class="pill-btn is-gold">${ps(lang, 'startLearningBtn')}</button>
      </form>
    `;
  }

  return `
    <main class="welcome-main">
      <div class="welcome-card">
        <div class="welcome-hero">
          <img src="${(import.meta.env && import.meta.env.BASE_URL) || '/'}hero-meadow.jpg" alt="${pl(lang, 'brandName')}" class="hero-img" />
          <div class="hero-badge-row">
            <span class="title-pill">🌱 ${pl(lang, 'brandName')} <span class="age-chip">${pl(lang, 'tagline')}</span></span>
          </div>
        </div>

        <div class="welcome-body">
          <h1 class="welcome-title">${ps(lang, 'entryTitle')}</h1>
          <p class="welcome-sub">${ps(lang, 'entrySubtitle')}</p>

          <div class="welcome-step">
            <label class="step-label" for="welcome-lang">${wr(lang, 'chooseLang')}</label>
            <div class="welcome-lang-row">
              <div class="lang-select-wrap">
                <select id="welcome-lang" class="lang-select">
                  ${LANGUAGES.map(
                    (l) => `<option value="${l.code}" ${l.code === lang ? 'selected' : ''}>${l.flag} ${l.native}</option>`
                  ).join('')}
                </select>
                <span class="lang-caret" aria-hidden="true">▼</span>
              </div>
              <button type="button" id="btn-test-voice" class="pill-btn">🔊 ${pl(lang, 'voiceTest')}</button>
            </div>
          </div>

          ${formBlock}

          <div class="welcome-footer">
            <button type="button" id="btn-parents" class="pill-btn">🛡️ ${pl(lang, 'parentsBtn')}</button>
          </div>
        </div>
      </div>
    </main>
  `;
}

function renderHubTopBar(child) {
  const lang = state.uiLang;
  const levelsObj = ps(lang, 'levels');
  const lvl = levelsObj[child?.age_level || 1] || levelsObj[1];
  const learnMeta = getLangMeta(child?.learning_language || lang);
  const audioMeta = getLangMeta(child?.audio_language || lang);

  return `
    <header class="top-bar">
      <div class="top-left">
        <button type="button" id="btn-sound" class="circle-icon-btn" aria-label="${sound.muted ? t(lang, 'soundOff') : t(lang, 'soundOn')}">${sound.muted ? '🔇' : '🔊'}</button>
        <span class="pill-btn child-chip" title="${escapeHtml(lvl.name)}">🌱 ${escapeHtml(child?.nickname || 'Sprout')} · ${escapeHtml(lvl.name)}</span>
      </div>

      <h1 class="title-pill">
        <span>🌱 ${pl(lang, 'brandName')}</span>
      </h1>

      <div class="top-right">
        <span class="pill-btn lang-pill" title="${escapeHtml(ps(lang, 'learningLangLabel'))} / ${escapeHtml(ps(lang, 'audioLangLabel'))}">📖 ${learnMeta.flag} · 🔊 ${audioMeta.flag}</span>
        <span class="pill-btn is-stars" aria-label="${escapeHtml(t(lang, 'starsLabel'))}">⭐ <strong id="star-count">${escapeHtml(child?.stars ?? 0)}</strong></span>
        <button type="button" id="btn-parent-setup" class="pill-btn" aria-label="${escapeHtml(ps(lang, 'parentDashboardBtn'))}">🛡️ ${escapeHtml(ps(lang, 'parentDashboardBtn'))}</button>
      </div>
    </header>
  `;
}

function renderHub(child) {
  const lang = state.uiLang;
  const learnLang = child?.learning_language || lang;
  const cats = ps(lang, 'categories');

  let contentHtml = '';
  if (state.hubTab === 'games') {
    const filtered = GAMES.filter((g) => state.categoryFilter === 'all' || g.category === state.categoryFilter);
    const perPage = 15;
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (state.page >= totalPages) state.page = 0;
    const start = state.page * perPage;
    const pageGames = filtered.slice(start, start + perPage);

    contentHtml = `
      ${renderLearningRoad(child?.stars || 0)}
      <div class="category-bar" role="tablist">
        ${CATEGORIES.map(
          (c) => `
          <button type="button" class="cat-chip ${state.categoryFilter === c.id ? 'is-active' : ''}" data-cat="${c.id}">
            ${c.icon} ${cats[c.id]}
          </button>
        `
        ).join('')}
      </div>
      ${state.categoryFilter === 'sensorial' ? `<p class="context-note">ℹ️ ${ps(lang, 'sensorialNote')}</p>` : ''}
      ${state.categoryFilter === 'sel' ? `<p class="context-note">ℹ️ ${ps(lang, 'selNote')}</p>` : ''}

      <section class="games-grid" aria-label="${pl(lang, 'brandName')}">
        ${pageGames
          .map((g) => {
            const langUnlocked = isGamePlayable(g, child);
            const levelUnlocked = store.isLevelUnlocked(child, g.minLevel);
            const unlocked = langUnlocked && levelUnlocked;
            const title = resolveGameTitle(g, learnLang);
            const skill = resolveGameSkill(g, learnLang);
            return `
              <button type="button" class="game-tile ${unlocked ? '' : 'is-locked'}" data-game-id="${g.id}" style="--ring-color:${g.ring}">
                <div class="medallion-wrap">
                  <div class="medallion">
                    ${g.iconSvg}
                    ${!unlocked ? `<span class="padlock-overlay" aria-hidden="true"><span class="padlock-badge">🔒</span></span>` : ''}
                  </div>
                  ${g.free ? `<span class="tile-badge is-free">${t(lang, 'freeBadge')}</span>` : ''}
                  ${g.signature ? `<span class="tile-badge is-sig">★</span>` : ''}
                </div>
                <span class="tile-title">${title}</span>
                <span class="tile-skill">${skill} · L${g.minLevel}</span>
              </button>
            `;
          })
          .join('')}
      </section>

      ${
        totalPages > 1
          ? `<nav class="pagination-bar" aria-label="${t(lang, 'pageLabel')}">
              <button type="button" id="prev-page" class="page-arrow" ${state.page === 0 ? 'disabled' : ''} aria-label="Previous page">◀</button>
              <div class="page-dots">
                ${Array.from({ length: totalPages })
                  .map((_, idx) => `<button type="button" class="page-dot ${idx === state.page ? 'is-active' : ''}" data-page="${idx}"></button>`)
                  .join('')}
              </div>
              <button type="button" id="next-page" class="page-arrow" ${state.page >= totalPages - 1 ? 'disabled' : ''} aria-label="Next page">▶</button>
            </nav>`
          : ''
      }
    `;
  } else if (state.hubTab === 'stories') {
    const activeStory = STORIES.find((s) => s.id === state.activeStoryId);
    if (activeStory && isStoryAvailable(activeStory, learnLang)) {
      const pageIndex = Math.min(Math.max(0, state.storyPage), activeStory.pages.length - 1);
      state.storyPage = pageIndex;
      const pageObj = activeStory.pages[pageIndex];
      const pageText = getStoryPageText(pageObj, learnLang);
      const storyImageSrc = pageObj.image ? `${import.meta.env.BASE_URL}${pageObj.image.replace(/^\\//, '')}` : null;
      const storyImageAlt = getStoryPageImageAlt(pageObj, learnLang) || '';
      const storyAudioLang = child?.audio_language || learnLang;
      const audioText = getStoryPageText(pageObj, storyAudioLang);
      const endMatter = getStoryEndMatter(activeStory, learnLang);
      const labels = STORY_READER_LABELS[lang] || STORY_READER_LABELS['en-US'];
      const isFinalPage = pageIndex === activeStory.pages.length - 1;
      contentHtml = `
        <section class="story-reader ${state.storyMode === 'bedtime' ? 'is-bedtime' : ''}">
          <div class="story-top">
            <button type="button" id="btn-story-back" class="pill-btn">⬅️ ${ps(lang, 'backBtn')}</button>
            <h2>${activeStory.icon} ${getStoryTitle(activeStory, learnLang)}</h2>
            ${audioText ? `<button type="button" id="btn-story-speak" class="pill-btn is-gold">🔊 ${ps(lang, 'listenStoryBtn')}</button>` : ''}
          </div>
          <div class="story-mode-switch" role="group" aria-label="${labels.anytime} / ${labels.bedtime}">
            <button type="button" id="btn-story-anytime" class="pill-btn ${state.storyMode === 'anytime' ? 'is-gold' : ''}" aria-pressed="${state.storyMode === 'anytime'}">☀️ ${labels.anytime}</button>
            <button type="button" id="btn-story-bedtime" class="pill-btn ${state.storyMode === 'bedtime' ? 'is-gold' : ''}" aria-pressed="${state.storyMode === 'bedtime'}">🌙 ${labels.bedtime}</button>
          </div>
          <div class="story-stage" style="background:${activeStory.bg}">
            ${storyImageSrc ? `<img class="story-illustration" src="${storyImageSrc}" alt="${storyImageAlt}" loading="lazy" decoding="async">` : `<div class="story-emoji">${pageObj.emoji}</div>`}
            <p class="story-text">${pageText}</p>
          </div>
          ${isFinalPage ? `
            <section class="story-endmatter" aria-label="${labels.takeaway}">
              <h3>🌱 ${labels.takeaway}</h3>
              <p>${endMatter.takeaway}</p>
              <h3>💬 ${labels.question}</h3>
              <p>${endMatter.caregiverQuestion}</p>
            </section>
          ` : ''}
          <div class="story-nav">
            <button type="button" id="btn-story-prev" class="pill-btn" ${pageIndex === 0 ? 'disabled' : ''}>◀ ${ps(lang, 'prevPageBtn')}</button>
            <span>${pageIndex + 1} / ${activeStory.pages.length}</span>
            <button type="button" id="btn-story-next" class="pill-btn is-gold" ${isFinalPage ? 'disabled' : ''}>${ps(lang, 'nextPageBtn')} ▶</button>
          </div>
        </section>
      `;
    } else {
      contentHtml = `
        <section class="stories-list-section">
          <h2>📖 ${ps(lang, 'storiesTitle')}</h2>
          <p class="demo-note">${ps(lang, 'storiesSubtitle')}</p>
          <div class="pd-cards-grid">
            ${STORIES.filter((s) => isStoryAvailable(s, learnLang)).map(
              (s) => `
              <button type="button" class="pd-card story-pick-card" data-sid="${s.id}" style="background:${s.bg}">
                <div class="story-card-icon">${s.icon}</div>
                <strong>${getStoryTitle(s, learnLang)}</strong>
                <span class="age-chip">L${s.ageLevel}</span>
              </button>
            `
            ).join('')}
          </div>
        </section>
      `;
    }
  } else if (state.hubTab === 'beyond') {
    contentHtml = `
      <section class="beyond-section">
        <h2>🌿 ${ps(lang, 'beyondTitle')}</h2>
        <p class="demo-note">${ps(lang, 'beyondSubtitle')}</p>
        <div class="pd-cards-grid">
          ${BEYOND_SCREEN_ACTIVITIES.map((act) => {
            const txt = getBeyondActivityText(act, learnLang);
            const done = store.isBeyondScreenCompleted(child?.child_id, act.id);
            return `
              <div class="pd-card ${done ? 'is-active-card' : ''}">
                <div class="pd-card-head">
                  <strong>${act.icon} ${txt.title}</strong>
                  <span class="age-chip">${act.durationMin} ${ps(lang, 'minutesUnit')}</span>
                </div>
                <p class="beyond-obj">${txt.objective}</p>
                <p class="beyond-inst">${txt.instructions}</p>
                <p class="demo-note"><strong>${ps(lang, 'materialsLabel')}:</strong> ${txt.materials}</p>
                <p class="demo-note"><strong>${ps(lang, 'safetyLabel')}:</strong> ${txt.safety}</p>
                <button type="button" class="pill-btn ${done ? 'is-gold' : ''} toggle-beyond-btn" data-aid="${act.id}">
                  ${done ? ps(lang, 'completedBadge') : ps(lang, 'markCompletedBtn')}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }

  return `
    ${renderHubTopBar(child)}
    <nav class="hub-subnav">
      <button type="button" class="hub-nav-btn ${state.hubTab === 'games' ? 'is-active' : ''}" data-htab="games">🎮 ${ps(lang, 'navGames')}</button>
      <button type="button" class="hub-nav-btn ${state.hubTab === 'stories' ? 'is-active' : ''}" data-htab="stories">📖 ${ps(lang, 'navStories')}</button>
      <button type="button" class="hub-nav-btn ${state.hubTab === 'beyond' ? 'is-active' : ''}" data-htab="beyond">🌿 ${ps(lang, 'navBeyond')}</button>
    </nav>
    <main class="hub-main">
      ${contentHtml}
    </main>
  `;
}

function renderGameShell() {
  const lang = state.uiLang;
  return `
    <main class="game-screen is-pure-game">
      <div class="game-card-shell">
        <div class="game-header-strip">
          <button type="button" id="btn-back" class="circle-icon-btn" aria-label="${t(lang, 'backHome')}">⬅️</button>
          <div class="round-pills" id="round-pills">
            <span class="round-dot is-active"></span>
            <span class="round-dot"></span>
            <span class="round-dot"></span>
          </div>
          <button type="button" id="btn-sound-game" class="circle-icon-btn" aria-label="${sound.muted ? t(lang, 'soundOff') : t(lang, 'soundOn')}">${sound.muted ? '🔇' : '🔊'}</button>
        </div>
        <div class="game-stage" id="game-stage"></div>
      </div>
    </main>
  `;
}

function renderDialogs() {
  return `
    <dialog id="gate-dialog" aria-labelledby="gate-title" closedby="any">
      <div class="modal-stack" id="gate-content"></div>
    </dialog>
    <dialog id="paywall-dialog" aria-labelledby="paywall-title" closedby="any">
      <div class="modal-stack" id="paywall-content"></div>
    </dialog>
    <dialog id="parents-dialog" aria-labelledby="parents-title" closedby="any">
      <div class="modal-stack" id="parents-content"></div>
    </dialog>
    <dialog id="confirm-dialog" aria-labelledby="confirm-title" closedby="any">
      <div class="modal-stack" id="confirm-content"></div>
    </dialog>
  `;
}

function generateParentalChallenge() {
  const useMultiply = Math.random() >= 0.5;
  const a = useMultiply ? 6 + Math.floor(Math.random() * 4) : 14 + Math.floor(Math.random() * 26);
  const b = useMultiply ? 4 + Math.floor(Math.random() * 5) : 15 + Math.floor(Math.random() * 15);
  return {
    expected: useMultiply ? a * b : a + b,
    problemLabel: useMultiply ? `${a} × ${b} = ?` : `${a} + ${b} = ?`
  };
}

function openParentalGate(onSuccess) {
  const dialog = document.getElementById('gate-dialog');
  const content = document.getElementById('gate-content');
  if (!dialog || !content) return;
  const lang = state.uiLang;
  const MAX_ATTEMPTS_BEFORE_REFRESH = 3;
  let challenge = generateParentalChallenge();
  let wrongAttempts = 0;
  let verified = false;
  dialog.returnValue = '';

  content.innerHTML = `
    <h1 id="gate-title" class="modal-title">🛡️ ${escapeHtml(t(lang, 'gateTitle'))}</h1>
    <p class="modal-desc">${escapeHtml(t(lang, 'gateDesc'))}</p>
    <div class="gate-problem" id="gate-problem">${escapeHtml(challenge.problemLabel)}</div>
    <input type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" id="gate-math-ans" class="gate-input" placeholder="${escapeHtml(t(lang, 'gatePlaceholder'))}" aria-label="${escapeHtml(t(lang, 'gatePlaceholder'))}" aria-describedby="gate-problem gate-math-err" autofocus />
    <p class="gate-error" id="gate-math-err" aria-live="polite"></p>
    <div class="entry-auth-row">
      <button type="button" id="gate-verify-btn" class="pill-btn is-gold">${escapeHtml(ps(lang, 'verifyConfirmBtn'))}</button>
      <button type="button" id="gate-cancel-btn" class="pill-btn">${escapeHtml(t(lang, 'cancel'))}</button>
    </div>
  `;

  const problemEl = document.getElementById('gate-problem');
  const input = document.getElementById('gate-math-ans');
  const err = document.getElementById('gate-math-err');
  dialog.onclose = () => {
    dialog.returnValue = '';
    dialog.onclose = null;
  };
  const submit = () => {
    if (verified) return;
    const raw = String(input?.value ?? '').trim();
    if (!/^\d+$/.test(raw) || Number(raw) !== challenge.expected) {
      wrongAttempts += 1;
      sound.playOops();
      if (wrongAttempts >= MAX_ATTEMPTS_BEFORE_REFRESH) {
        challenge = generateParentalChallenge();
        wrongAttempts = 0;
        if (problemEl) problemEl.textContent = challenge.problemLabel;
      }
      if (err) err.textContent = t(lang, 'gateWrong');
      if (input) {
        input.value = '';
        input.focus();
      }
      return;
    }
    verified = true;
    sound.playSuccess();
    dialog.close();
    onSuccess();
  };
  document.getElementById('gate-verify-btn')?.addEventListener('click', submit);
  input?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submit();
    }
  });
  document.getElementById('gate-cancel-btn')?.addEventListener('click', () => dialog.close());
  dialog.showModal();
}

function openPaywall(targetGame = null) {
  openParentalGate(() => {
    const dialog = document.getElementById('paywall-dialog');
    const content = document.getElementById('paywall-content');
    if (!dialog || !content) return;
    const lang = state.uiLang;
    const child = getActiveChild();
    const learnLang = child?.learning_language || lang;
    const defaultAdd = learnLang === 'en-US' ? 'de-DE' : 'en-US';

    if (!store.isRegistered()) {
      content.innerHTML = `
        <h1 id="paywall-title" class="modal-title">🔒 ${ps(lang, 'confirmPurchaseTitle')}</h1>
        <p class="modal-desc">${ps(lang, 'guestPurchaseBlocked')}</p>
        <button type="button" id="pw-go-reg" class="modal-btn is-gold">${ps(lang, 'registerParent')}</button>
        <button type="button" id="pw-close" class="modal-btn is-ghost">${t(lang, 'cancel')}</button>
      `;
      document.getElementById('pw-go-reg')?.addEventListener('click', async () => {
        dialog.close();
        try { if (store.firebaseAuthenticated) await signOutParentAccount(); }
        catch (error) { console.warn('Could not securely end the parent session:', error?.message || error); return; }
        activeParentIdentity = null;
        store.signOut();
        state.entryMode = 'register';
        render();
      });
      document.getElementById('pw-close')?.addEventListener('click', () => dialog.close());
      dialog.showModal();
      return;
    }

    const gameName = targetGame ? resolveGameTitle(targetGame, lang) : '3-Game Package';
    content.innerHTML = `
      <h1 id="paywall-title" class="modal-title">🔓 ${ps(lang, 'confirmPurchaseTitle')}</h1>
      <p class="modal-desc">${targetGame ? escapeHtml(t(lang, 'unlockThisTitle')).replace('{game}', () => escapeHtml(gameName)) : escapeHtml(ps(lang, 'purchasesSubtitle'))}</p>
      <div class="pd-form-grid">
        <label>${ps(lang, 'primaryLangNotice')}
          <select id="pw-prim">
            ${LANGUAGES.map((l) => `<option value="${l.code}" ${l.code === learnLang ? 'selected' : ''}>${l.flag} ${l.native}</option>`).join('')}
          </select>
        </label>
        <label>${ps(lang, 'additionalLangNotice')}
          <select id="pw-add">
            ${LANGUAGES.map((l) => `<option value="${l.code}" ${l.code === defaultAdd ? 'selected' : ''}>${l.flag} ${l.native}</option>`).join('')}
          </select>
        </label>
      </div>
      <div class="pd-warning-box">
        <strong>⚠️ ${ps(lang, 'permanentWarning')}</strong>
        <label class="checkbox-row">
          <input type="checkbox" id="pw-confirm-check" />
          <span>${ps(lang, 'confirmLangCheckbox')}</span>
        </label>
      </div>
      <p class="demo-note">${ps(lang, 'oneTimePaymentNote')}</p>
      <p class="gate-error" id="pw-err" aria-live="polite"></p>
      ${targetGame ? `<button type="button" id="pw-buy-single" class="modal-btn is-primary">${ps(lang, 'buySingleBtn')}</button>` : ''}
      <button type="button" id="pw-buy-pack3" class="modal-btn is-gold">${ps(lang, 'buyPack3Btn')}</button>
      <button type="button" id="pw-buy-pack5" class="modal-btn is-gold">${ps(lang, 'buyPack5Btn')}</button>
      <button type="button" id="pw-close" class="modal-btn is-ghost">${t(lang, 'cancel')}</button>
    `;

    const doBuy = async (type) => {
      const checked = document.getElementById('pw-confirm-check')?.checked;
      const pLang = document.getElementById('pw-prim')?.value;
      const aLang = document.getElementById('pw-add')?.value;
      const err = document.getElementById('pw-err');
      if (!checked) {
        if (err) err.textContent = ps(lang, 'confirmLangCheckbox');
        return;
      }
      if (pLang === aLang) {
        if (err) err.textContent = 'Select two different languages.';
        return;
      }
      const product = PRODUCTS[type];
      const paidIds = GAMES.filter((g) => !g.free).map((g) => g.id);
      const ids = type === 'single' && targetGame ? [targetGame.id] : paidIds.slice(0, product.gameCount);
      await executePurchase({ product, gameIds: ids, primaryLang: pLang, additionalLang: aLang });
      sound.playFanfare();
      dialog.close();
      if (targetGame && isGamePlayable(targetGame, getActiveChild())) {
        state.activeGameId = targetGame.id;
        state.gameStartTime = Date.now();
      }
      render();
    };

    document.getElementById('pw-buy-single')?.addEventListener('click', () => doBuy('single'));
    document.getElementById('pw-buy-pack3')?.addEventListener('click', () => doBuy('pack3'));
    document.getElementById('pw-buy-pack5')?.addEventListener('click', () => doBuy('pack5'));
    document.getElementById('pw-close')?.addEventListener('click', () => dialog.close());
    dialog.showModal();
  });
}

function openParentsLegalModal() {
  const dialog = document.getElementById('parents-dialog');
  const content = document.getElementById('parents-content');
  if (!dialog || !content) return;
  const lang = state.uiLang;
  const diag = sound.getVoiceDiagnostics();
  const bullets = pl(lang, 'legalBullets');

  content.innerHTML = `
    <h1 id="parents-title" class="modal-title">🛡️ ${pl(lang, 'legalTitle')}</h1>
    <p class="modal-desc">${pl(lang, 'legalSummary')}</p>
    <ul class="legal-list">${bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
    <div class="voice-box">
      <h2 class="voice-title">🔊 ${pl(lang, 'voiceTitle')}</h2>
      <div class="voice-grid">
        ${diag
          .map(
            (v) => `
          <div class="voice-row">
            <span class="voice-lang">${v.flag} ${escapeHtml(v.native)}</span>
            <span class="voice-status ${v.hasNativeVoice ? 'is-ok' : 'is-fallback'}">${escapeHtml(v.voiceName)}</span>
            <button type="button" class="voice-test-btn" data-lang="${escapeHtml(v.code)}">${escapeHtml(pl(lang, 'voiceTest'))}</button>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
    <button type="button" id="close-parents-btn" class="modal-btn is-primary">${ps(lang, 'closeBtn')}</button>
  `;

  content.querySelectorAll('.voice-test-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.lang;
      sound.speak(pl(code, 'voiceSample'), code);
    });
  });
  document.getElementById('close-parents-btn')?.addEventListener('click', () => dialog.close());
  dialog.showModal();
}

async function showVictory(game) {
  if (state.completionInProgress) return;
  state.completionInProgress = true;
  state.completionSaveWarning = false;

  const child = getActiveChild();
  const durationSec = Math.max(10, Math.round((Date.now() - (state.gameStartTime || Date.now())) / 1000));
  if (child) {
    try {
      if (store.getParent()?.account_status === 'registered') {
        const identity = await getCurrentParentIdentity();
        await persistRegisteredGameCompletion({ identity, store, child, game, durationSeconds: durationSec });
        scheduleRegisteredProgressSync(identity);
      } else {
        store.recordGameCompletion({
          childId: child.child_id,
          gameId: game.id,
          category: game.category,
          level: child.age_level,
          starsEarned: 3,
          durationSeconds: durationSec
        });
      }
    } catch (error) {
      state.completionSaveWarning = true;
      console.warn('Game completion could not be confirmed as saved:', error?.message || error);
    }
  }

  const stage = document.getElementById('game-stage');
  if (!stage) return;
  const lang = state.uiLang;
  const learnLang = child?.learning_language || lang;
  const beyond = BEYOND_SCREEN_ACTIVITIES.find((a) => a.id === game.beyondId) || BEYOND_SCREEN_ACTIVITIES[0];
  const beyondTxt = getBeyondActivityText(beyond, learnLang);
  const nextIdx = GAMES.findIndex((g) => g.id === game.id) + 1;
  const nextGame = nextIdx < GAMES.length ? GAMES[nextIdx] : GAMES[0];

  stage.innerHTML = `
    <div class="victory-box">
      <div class="victory-stars">⭐⭐⭐</div>
      <h2 class="modal-title">${t(lang, 'greatJob')}</h2>
      ${state.completionSaveWarning ? '<p class="modal-desc" role="status">Progress saving needs attention. Your completion could not be confirmed as saved on this device.</p>' : ''}
      <div class="beyond-tip-box">
        <strong>🌿 ${ps(lang, 'beyondTitle')}:</strong> ${beyondTxt.title} — ${beyondTxt.instructions}
      </div>
      <div class="victory-actions">
        <button type="button" id="btn-replay" class="pill-btn is-gold">🔄 ${t(lang, 'playAgain')}</button>
        <button type="button" id="btn-next-game" class="pill-btn">➡️ ${t(lang, 'nextGame')}</button>
        <button type="button" id="btn-home-win" class="pill-btn">🏡 ${t(lang, 'backHome')}</button>
      </div>
    </div>
  `;

  document.getElementById('btn-replay')?.addEventListener('click', () => {
    state.completionInProgress = false;
    state.completionSaveWarning = false;
    state.gameStartTime = Date.now();
    render();
  });
  document.getElementById('btn-home-win')?.addEventListener('click', () => {
    state.completionInProgress = false;
    state.completionSaveWarning = false;
    state.activeGameId = null;
    render();
  });
  document.getElementById('btn-next-game')?.addEventListener('click', () => {
    state.completionInProgress = false;
    state.completionSaveWarning = false;
    if (isGamePlayable(nextGame, getActiveChild()) && store.isLevelUnlocked(getActiveChild(), nextGame.minLevel)) {
      state.activeGameId = nextGame.id;
      state.gameStartTime = Date.now();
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

  const child = getActiveChild();
  if (child && store.isEntryCompleted()) {
    syncDocumentLang(child.interface_language);
  } else {
    syncDocumentLang(state.uiLang);
  }

  const activeGame = state.activeGameId ? GAMES.find((g) => g.id === state.activeGameId) : null;

  let bodyHtml = '';
  if (!store.isEntryCompleted()) {
    bodyHtml = renderEntryScreen();
  } else if (state.inParentDashboard) {
    bodyHtml = renderParentDashboard({
      activeTab: state.parentTab,
      uiLang: state.uiLang,
      identity: activeParentIdentity,
      onChangeTab: (tb) => { state.parentTab = tb; render(); },
      onExitDashboard: () => { state.inParentDashboard = false; render(); },
      onOpenAuth: async (mode) => {
        try {
          if (store.firebaseAuthenticated) await signOutParentAccount();
          activeParentIdentity = null;
          store.signOut();
          state.inParentDashboard = false;
          state.entryMode = mode;
          render();
        } catch (error) {
          console.warn('Could not securely end the parent session:', error?.message || error);
        }
      },
      onRerender: render
    });
  } else if (activeGame) {
    bodyHtml = renderGameShell();
  } else {
    bodyHtml = renderHub(child);
  }

  app.innerHTML = `
    <div class="app-shell">
      ${meadowSvg()}
      ${bodyHtml}
      ${renderDialogs()}
    </div>
  `;

  // === ENTRY SCREEN EVENTS ===
  if (!store.isEntryCompleted()) {
    document.getElementById('welcome-lang')?.addEventListener('change', (e) => {
      syncDocumentLang(e.target.value);
      render();
    });
    document.getElementById('btn-test-voice')?.addEventListener('click', () => {
      sound.speak(pl(state.uiLang, 'voiceSample'), state.uiLang);
    });
    document.getElementById('btn-parents')?.addEventListener('click', openParentsLegalModal);

    document.querySelectorAll('.pick-existing-child').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.setActiveChild(btn.dataset.cid);
        render();
      });
    });

    document.getElementById('btn-guest-mode')?.addEventListener('click', () => {
      store.continueAsGuest(state.uiLang);
      if (store.getChildren().length <= 1 && !localStorage.getItem('lsg_stars')) {
        state.entryMode = 'new_child';
        store.db.entryCompleted = false;
      }
      render();
    });

    document.getElementById('btn-open-register')?.addEventListener('click', () => {
      state.entryMode = 'register';
      render();
    });
    document.getElementById('btn-open-signin')?.addEventListener('click', () => {
      state.entryMode = 'signin';
      render();
    });
    document.getElementById('btn-auth-back')?.addEventListener('click', () => {
      state.entryMode = 'choose';
      render();
    });

    document.getElementById('register-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const err = document.getElementById('auth-error');
      const submit = e.currentTarget.querySelector('button[type="submit"]');
      const email = document.getElementById('reg-email')?.value || '';
      const password = document.getElementById('reg-pass')?.value || '';
      if (!document.getElementById('reg-terms')?.checked) return;
      if (submit) submit.disabled = true;
      try {
        const result = await registerParentCredentials({ email, password });
        state.pendingEmail = result.identity.email || email.trim().toLowerCase();
        store.setFirebaseParent(result.identity, { termsAcceptedAt: new Date().toISOString() });
        state.entryMode = 'verify';
        render();
        const message = document.getElementById('auth-error');
        if (message && !result.verificationEmailSent) message.textContent = ps(state.uiLang, 'verificationRetryMessage');
      } catch (ex) {
        if (err) err.textContent = getSafeAuthErrorMessage(ex, 'register');
        if (submit) submit.disabled = false;
      }
    });

    document.getElementById('verify-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const err = document.getElementById('auth-error');
      const submit = e.currentTarget.querySelector('button[type="submit"]');
      const email = document.getElementById('verify-email')?.value || state.pendingEmail;
      const password = document.getElementById('verify-pass')?.value || '';
      if (submit) submit.disabled = true;
      try {
        const sent = await resendParentVerificationEmail({ email, password });
        if (err) err.textContent = sent ? ps(state.uiLang, 'verificationEmailSent') : ps(state.uiLang, 'alreadyVerified');
      } catch (ex) {
        if (err) err.textContent = getSafeAuthErrorMessage(ex, 'register');
      } finally {
        if (submit) submit.disabled = false;
      }
    });

    document.getElementById('btn-verified-continue')?.addEventListener('click', () => {
      state.entryMode = 'signin';
      render();
    });

    document.getElementById('signin-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const err = document.getElementById('auth-error');
      const submit = e.currentTarget.querySelector('button[type="submit"]');
      const email = document.getElementById('signin-email')?.value || '';
      const password = document.getElementById('signin-pass')?.value || '';
      if (submit) submit.disabled = true;
      try {
        const identity = await signInParentCredentials({ email, password });
        store.setFirebaseParent(identity, { claimGuest: false });
        await ensureParentProfile(identity);
        const cloudChildren = await listParentChildProfiles(identity.uid);
        store.mergeCloudChildProfiles(identity.uid, cloudChildren);
        activeParentIdentity = identity;
        try {
          const recovery = await recoverRegisteredGameCompletions({ identity, store });
          if (recovery.applied || recovery.retained) console.info('Recovered local learning completions:', recovery);
          scheduleRegisteredProgressSync(identity);
        } catch (recoveryError) {
          console.warn('Pending local learning completions could not be recovered yet:', recoveryError?.message || recoveryError);
        }
        state.pendingEmail = identity.email || '';
        state.entryMode = cloudChildren.length ? 'choose' : 'new_child';
        render();
      } catch (ex) {
        activeParentIdentity = null;
        try { await signOutParentAccount(); } catch { /* session cleanup is best effort */ }
        store.setFirebaseAuthState(null);
        store.signOut();
        if (err) err.textContent = getSafeAuthErrorMessage(ex, 'profile-sync');
        if (submit) submit.disabled = false;
      }
    });

    document.getElementById('btn-password-reset')?.addEventListener('click', async () => {
      const err = document.getElementById('auth-error');
      const email = document.getElementById('signin-email')?.value || '';
      try {
        await requestParentPasswordReset(email);
        if (err) err.textContent = ps(state.uiLang, 'passwordResetSent');
      } catch (ex) {
        if (err) err.textContent = getSafeAuthErrorMessage(ex, 'sign-in');
      }
    });

    document.getElementById('onboarding-child-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const nick = document.getElementById('onb-nick')?.value;
      const lvl = Number(document.getElementById('onb-level')?.value || 1);
      const iLang = document.getElementById('onb-lang-i')?.value;
      const lLang = document.getElementById('onb-lang-l')?.value;
      const aLang = document.getElementById('onb-lang-a')?.value;
      const existing = store.getActiveChild();
      let child;
      if (existing && existing.nickname === 'Sprout' && store.getChildren().length === 1) {
        child = store.updateChildProfile(existing.child_id, {
          nickname: nick,
          age_level: lvl,
          interface_language: iLang,
          learning_language: lLang,
          audio_language: aLang
        });
      } else {
        child = store.createChildProfile({
          nickname: nick,
          age_level: lvl,
          interface_language: iLang,
          learning_language: lLang,
          audio_language: aLang
        });
      }
      const parentId = store.getParent()?.parent_id;
      try {
        if (store.getParent()?.account_status === 'registered') {
          if (!store.firebaseAuthenticated || !parentId || !child) {
            throw new Error('Sign in again before saving this child profile.');
          }
          await saveParentChildProfile(parentId, child);
          store.markChildCloudSynced(child.child_id);
        }
        store.db.entryCompleted = true;
        store.save();
        state.entryMode = 'choose';
        render();
      } catch (ex) {
        const err = document.getElementById('auth-error');
        if (err) err.textContent = getSafeAuthErrorMessage(ex, 'profile-sync');
      }
    });
    return;
  }

  // === PARENT DASHBOARD ===
  if (state.inParentDashboard) {
    bindParentDashboardEvents({
      uiLang: state.uiLang,
      identity: activeParentIdentity,
      onChangeTab: (tb) => { state.parentTab = tb; render(); },
      onExitDashboard: () => { state.inParentDashboard = false; render(); },
      onOpenAuth: async (mode) => {
        try { if (store.firebaseAuthenticated) await signOutParentAccount(); }
        catch (error) { console.warn('Could not securely end the parent session:', error?.message || error); return; }
        activeParentIdentity = null;
        state.inParentDashboard = false;
        store.signOut();
        state.entryMode = mode;
        render();
      },
      onRerender: render
    });
    return;
  }

  // === GAME VIEW ===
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
      lang: child?.learning_language || state.uiLang,
      audioLang: child?.audio_language || child?.learning_language || state.uiLang,
      level: child?.age_level || 1,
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

  // === HUB EVENTS ===
  document.getElementById('btn-sound')?.addEventListener('click', () => {
    sound.toggleMute();
    render();
  });

  document.getElementById('btn-parent-setup')?.addEventListener('click', () => {
    openParentalGate(() => {
      state.inParentDashboard = true;
      render();
    });
  });

  document.querySelectorAll('.hub-nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.hubTab = btn.dataset.htab;
      state.activeStoryId = null;
      render();
    });
  });

  document.querySelectorAll('.cat-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.categoryFilter = btn.dataset.cat;
      state.page = 0;
      render();
    });
  });

  document.querySelectorAll('.game-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      const id = Number(tile.dataset.gameId);
      const game = GAMES.find((g) => g.id === id);
      if (!game) return;
      sound.playPop();
      if (!store.isLevelUnlocked(child, game.minLevel)) {
        openParentalGate(() => {
          state.inParentDashboard = true;
          state.parentTab = 'profiles';
          render();
        });
        return;
      }
      if (isGamePlayable(game, child)) {
        state.activeGameId = game.id;
        state.completionInProgress = false;
        state.completionSaveWarning = false;
        state.gameStartTime = Date.now();
        render();
      } else {
        openPaywall(game);
      }
    });
  });

  document.getElementById('prev-page')?.addEventListener('click', () => {
    if (state.page > 0) { state.page--; render(); }
  });
  document.getElementById('next-page')?.addEventListener('click', () => {
    state.page++;
    render();
  });
  document.querySelectorAll('.page-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      state.page = Number(dot.dataset.page);
      render();
    });
  });

  // Stories
  document.querySelectorAll('.story-pick-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.stopSpeech();
      state.activeStoryId = btn.dataset.sid;
      state.storyPage = 0;
      state.storyMode = 'anytime';
      render();
    });
  });
  document.getElementById('btn-story-back')?.addEventListener('click', () => {
    sound.stopSpeech();
    state.activeStoryId = null;
    render();
  });
  document.getElementById('btn-story-anytime')?.addEventListener('click', () => {
    sound.stopSpeech();
    state.storyMode = 'anytime';
    render();
  });
  document.getElementById('btn-story-bedtime')?.addEventListener('click', () => {
    sound.stopSpeech();
    state.storyMode = 'bedtime';
    render();
  });
  document.getElementById('btn-story-speak')?.addEventListener('click', () => {
    const s = STORIES.find((x) => x.id === state.activeStoryId);
    if (!s) return;
    const storyAudioLang = child?.audio_language || child?.learning_language || state.uiLang;
    const txt = getStoryPageText(s.pages[state.storyPage], storyAudioLang);
    if (txt) sound.speak(txt, storyAudioLang);
  });
  document.getElementById('btn-story-prev')?.addEventListener('click', () => {
    if (state.storyPage > 0) { sound.stopSpeech(); state.storyPage--; render(); }
  });
  document.getElementById('btn-story-next')?.addEventListener('click', () => {
    const currentStory = STORIES.find((x) => x.id === state.activeStoryId);
    if (currentStory && state.storyPage < currentStory.pages.length - 1) {
      sound.stopSpeech();
      state.storyPage++;
      render();
    }
  });

  // Beyond Screen
  document.querySelectorAll('.toggle-beyond-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (child) {
        store.toggleBeyondScreen(child.child_id, btn.dataset.aid);
        sound.playSuccess();
        render();
      }
    });
  });
}

if (store.getParent()?.account_status === 'registered') {
  if (import.meta.env.DEV && import.meta.env.VITE_FIREBASE_PROJECT_ID === 'demo-montisprout-dev') {
    getCurrentParentIdentity().then(async (identity) => {
      if (!store.setFirebaseAuthState(identity)) {
        state.entryMode = 'signin';
        render();
        return;
      }
      await ensureParentProfile(identity);
      const cloudChildren = await listParentChildProfiles(identity.uid);
      store.mergeCloudChildProfiles(identity.uid, cloudChildren);
      activeParentIdentity = identity;
      try {
        const recovery = await recoverRegisteredGameCompletions({ identity, store });
        if (recovery.applied || recovery.retained) console.info('Recovered local learning completions:', recovery);
        scheduleRegisteredProgressSync(identity);
      } catch (recoveryError) {
        console.warn('Pending local learning completions could not be recovered yet:', recoveryError?.message || recoveryError);
      }
      state.entryMode = cloudChildren.length ? 'choose' : 'new_child';
      render();
    }).catch(async (error) => {
      activeParentIdentity = null;
      store.setFirebaseAuthState(null);
      state.entryMode = 'signin';
      state.pendingEmail = store.getParent()?.email || '';
      try { await signOutParentAccount(); } catch { /* session cleanup is best effort */ }
      render();
      console.warn('Firebase parent data could not be restored:', error?.message || error);
    });
  } else {
    // No production Firebase environment is configured in this foundation step.
    store.setFirebaseAuthState(null);
    state.entryMode = 'signin';
  }
}

render();
