import { LANGUAGES, AGE_LEVELS, CATEGORIES, t, ps, pl, getLangMeta } from './i18n.js';
import { GAMES, resolveGameTitle } from './games.js';
import { BEYOND_SCREEN_ACTIVITIES, getBeyondActivityText } from './beyondScreen.js';
import { store } from './store.js';
import { sound } from './audio.js';
import { reauthenticateParentAccount, signOutParentAccount } from './auth.js';
import { createDefaultGuestMigrationClient } from './guestMigrationClient.js';
import { PRODUCTS, executePurchase, executeLanguageUpgrade, restorePurchases } from './billing.js';
import { PRINTABLE_TEMPLATES, renderPrintablePreviewHtml, printWorksheet } from './printables.js';
import { escapeHtml } from './utils.js';

function askDestructiveConfirm({ title, description, confirmLabel, cancelLabel, onConfirm }) {
  const dialog = document.getElementById('confirm-dialog');
  const body = document.getElementById('confirm-content');
  if (!dialog || !body || typeof dialog.showModal !== 'function') {
    // Fail closed: never bypass or fall back to an unreviewed browser confirm() dialog.
    return false;
  }

  let handled = false;
  let submitted = false;
  dialog.returnValue = '';
  dialog.setAttribute('aria-describedby', 'confirm-desc');
  body.innerHTML = `
    <h1 id="confirm-title" class="modal-title">⚠️ ${escapeHtml(title)}</h1>
    <p class="modal-desc" id="confirm-desc">${escapeHtml(description)}</p>
    <form method="dialog" id="confirm-form" class="entry-auth-row">
      <button type="submit" id="confirm-no-btn" value="cancel" class="pill-btn" autofocus>${escapeHtml(cancelLabel)}</button>
      <button type="submit" id="confirm-yes-btn" value="confirm" class="pill-btn is-danger">${escapeHtml(confirmLabel)}</button>
    </form>
  `;

  const form = document.getElementById('confirm-form');
  const yesBtn = document.getElementById('confirm-yes-btn');
  const noBtn = document.getElementById('confirm-no-btn');

  const finish = (choice) => {
    if (handled) return;
    handled = true;
    dialog.returnValue = '';
    dialog.removeAttribute('aria-describedby');
    dialog.onclose = null;
    if (choice === 'confirm') {
      onConfirm();
    }
  };

  dialog.onclose = () => finish(dialog.returnValue);
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (submitted) return;
    submitted = true;
    const choice = e.submitter?.value === 'confirm' ? 'confirm' : 'cancel';
    if (yesBtn) yesBtn.disabled = true;
    if (noBtn) noBtn.disabled = true;
    dialog.close(choice);
  });

  dialog.showModal();
  return true;
}

function getRecommendations(child) {
  const level = child?.age_level || 1;
  const history = store.db.learningHistory.filter((h) => h.child_id === child?.child_id);
  const playedIds = new Set(history.map((h) => h.game_id));
  const nextGame =
    GAMES.find((g) => g.minLevel <= level && !playedIds.has(g.id)) ||
    GAMES.find((g) => g.minLevel <= level) ||
    GAMES[0];

  const catCounts = {};
  history.forEach((h) => {
    catCounts[h.category] = (catCounts[h.category] || 0) + 1;
  });
  const leastCat = ['language', 'math', 'sensorial', 'logic', 'practical', 'science', 'sel'].sort(
    (a, b) => (catCounts[a] || 0) - (catCounts[b] || 0)
  )[0];
  const revisionGame = GAMES.find((g) => g.category === leastCat && g.minLevel <= level) || GAMES[1];
  const realWorld =
    BEYOND_SCREEN_ACTIVITIES.find((a) => !store.isBeyondScreenCompleted(child?.child_id, a.id)) ||
    BEYOND_SCREEN_ACTIVITIES[0];

  return { nextGame, revisionGame, realWorld };
}

export function renderParentDashboard({
  activeTab,
  uiLang,
  identity,
  onChangeTab,
  onExitDashboard,
  onOpenAuth,
  onRerender
}) {
  const parent = store.getParent();
  const children = store.getChildren();
  const activeChild = store.getActiveChild();
  const isReg = store.isRegistered();

  const tabs = [
    { id: 'profiles', label: ps(uiLang, 'tabProfiles'), icon: '👶' },
    { id: 'progress', label: ps(uiLang, 'tabProgress'), icon: '📊' },
    { id: 'purchases', label: ps(uiLang, 'tabPurchases'), icon: '🔓' },
    { id: 'printables', label: ps(uiLang, 'tabPrintables'), icon: '🖨️' },
    { id: 'settings', label: ps(uiLang, 'tabSettings'), icon: '⚙️' }
  ];

  let tabBody = '';

  if (activeTab === 'profiles') {
    const levelsObj = ps(uiLang, 'levels');
    tabBody = `
      <div class="pd-section">
        <div class="pd-account-banner">
          <div>
            <strong>${isReg ? `✅ ${escapeHtml(ps(uiLang, 'accountSignedInAs'))}: ${escapeHtml(parent?.email || '')}` : `🌱 ${escapeHtml(ps(uiLang, 'accountGuestMode'))}`}</strong>
          </div>
          ${!isReg ? `<button type="button" id="pd-upgrade-guest" class="pill-btn is-gold">${escapeHtml(ps(uiLang, 'upgradeGuestBtn'))}</button>` : ''}
        </div>

        <h3 class="pd-heading">${escapeHtml(ps(uiLang, 'tabProfiles'))}</h3>
        <div class="pd-cards-grid">
          ${children
            .map((c) => {
              const isActive = activeChild && c.child_id === activeChild.child_id;
              const lvl = levelsObj[c.age_level] || levelsObj[1];
              const iMeta = getLangMeta(c.interface_language);
              const lMeta = getLangMeta(c.learning_language);
              const aMeta = getLangMeta(c.audio_language);
              return `
                <div class="pd-card ${isActive ? 'is-active-card' : ''}">
                  <div class="pd-card-head">
                    <strong>${escapeHtml(c.nickname)}</strong>
                    <span class="age-chip">${escapeHtml(lvl.name)} (${escapeHtml(lvl.ages)})</span>
                  </div>
                  <div class="pd-meta-list">
                    <div>⭐ ${escapeHtml(c.stars || 0)}</div>
                    <div>🖥️ ${iMeta.flag} ${escapeHtml(iMeta.native)}</div>
                    <div>📖 ${lMeta.flag} ${escapeHtml(lMeta.native)}</div>
                    <div>🔊 ${aMeta.flag} ${escapeHtml(aMeta.native)}</div>
                  </div>
                  <div class="pd-level-locks">
                    ${AGE_LEVELS.map((al) => {
                      const unlocked = store.isLevelUnlocked(c, al.id);
                      return unlocked
                        ? `<span class="mini-badge is-ok">${al.icon} L${al.id} ${escapeHtml(ps(uiLang, 'levelUnlockedBadge'))}</span>`
                        : `<button type="button" class="mini-btn unlock-lvl-btn" data-cid="${escapeHtml(c.child_id)}" data-lvl="${escapeHtml(al.id)}">🔓 ${escapeHtml(ps(uiLang, 'unlockHigherLevel'))} ${escapeHtml(al.id)}</button>`;
                    }).join('')}
                  </div>
                  <div class="pd-card-actions">
                    <button type="button" class="pill-btn switch-child-btn" data-cid="${escapeHtml(c.child_id)}">${isActive ? '✓ Active' : escapeHtml(ps(uiLang, 'switchProfileBtn'))}</button>
                    ${children.length > 1 ? `<button type="button" class="pill-btn is-danger del-child-btn" data-cid="${escapeHtml(c.child_id)}" aria-label="${escapeHtml(ps(uiLang, 'deleteChildBtn'))}: ${escapeHtml(c.nickname)}">🗑️</button>` : ''}
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>

        ${
          activeChild
            ? `
          <form id="edit-child-form" class="pd-form">
            <h4>${escapeHtml(ps(uiLang, 'editProfileTitle'))}: ${escapeHtml(activeChild.nickname)}</h4>
            <p class="demo-note">${escapeHtml(ps(uiLang, 'langIndependenceHint'))}</p>
            <div class="pd-form-grid">
              <label>${escapeHtml(ps(uiLang, 'childNicknameLabel'))}
                <input type="text" id="edit-nickname" value="${escapeHtml(activeChild.nickname)}" maxlength="24" required />
              </label>
              <label>${escapeHtml(ps(uiLang, 'ageLevelLabel'))}
                <select id="edit-age-level">
                  ${AGE_LEVELS.map((al) => `<option value="${al.id}" ${activeChild.age_level === al.id ? 'selected' : ''}>${al.icon} ${escapeHtml(levelsObj[al.id].name)} (${escapeHtml(levelsObj[al.id].ages)})</option>`).join('')}
                </select>
              </label>
              <label>${escapeHtml(ps(uiLang, 'interfaceLangLabel'))}
                <select id="edit-lang-interface">
                  ${LANGUAGES.map((l) => `<option value="${l.code}" ${activeChild.interface_language === l.code ? 'selected' : ''}>${l.flag} ${escapeHtml(l.native)}</option>`).join('')}
                </select>
              </label>
              <label>${escapeHtml(ps(uiLang, 'learningLangLabel'))}
                <select id="edit-lang-learning">
                  ${LANGUAGES.map((l) => `<option value="${l.code}" ${activeChild.learning_language === l.code ? 'selected' : ''}>${l.flag} ${escapeHtml(l.native)}</option>`).join('')}
                </select>
              </label>
              <label>${escapeHtml(ps(uiLang, 'audioLangLabel'))}
                <select id="edit-lang-audio">
                  ${LANGUAGES.map((l) => `<option value="${l.code}" ${activeChild.audio_language === l.code ? 'selected' : ''}>${l.flag} ${escapeHtml(l.native)}</option>`).join('')}
                </select>
              </label>
            </div>
            <button type="submit" class="pill-btn is-gold">${escapeHtml(ps(uiLang, 'saveProfileBtn'))}</button>
          </form>
        `
            : ''
        }

        <form id="add-child-form" class="pd-form">
          <h4>${escapeHtml(ps(uiLang, 'addChildBtn'))}</h4>
          <div class="pd-form-grid">
            <label>${escapeHtml(ps(uiLang, 'childNicknameLabel'))}
              <input type="text" id="new-nickname" placeholder="${escapeHtml(ps(uiLang, 'childNicknamePlaceholder'))}" maxlength="24" required />
            </label>
            <label>${escapeHtml(ps(uiLang, 'ageLevelLabel'))}
              <select id="new-age-level">
                ${AGE_LEVELS.map((al) => `<option value="${al.id}">${al.icon} ${escapeHtml(levelsObj[al.id].name)} (${escapeHtml(levelsObj[al.id].ages)})</option>`).join('')}
              </select>
            </label>
          </div>
          <button type="submit" class="pill-btn">${escapeHtml(ps(uiLang, 'addChildBtn'))}</button>
        </form>
      </div>
    `;
  } else if (activeTab === 'progress') {
    const report = store.getWeeklyReport(activeChild?.child_id);
    const cats = ps(uiLang, 'categories');
    const recs = getRecommendations(activeChild);
    const maxCat = Math.max(1, ...Object.values(report.categoryCounts));

    tabBody = `
      <div class="pd-section">
        <h3 class="pd-heading">📊 ${escapeHtml(ps(uiLang, 'weeklyReportTitle'))} — ${escapeHtml(activeChild?.nickname || '')}</h3>
        <p class="demo-note">${escapeHtml(ps(uiLang, 'weeklyDisclaimer'))}</p>
        <div class="pd-stats-row">
          <div class="stat-box"><strong>${escapeHtml(report.activitiesCompleted)}</strong><span>${escapeHtml(ps(uiLang, 'activitiesCompleted'))}</span></div>
          <div class="stat-box"><strong>${escapeHtml(report.minutesSpent)} ${escapeHtml(ps(uiLang, 'minutesUnit'))}</strong><span>${escapeHtml(ps(uiLang, 'timeSpent'))}</span></div>
          <div class="stat-box"><strong>⭐ ${escapeHtml(report.starsEarned)}</strong><span>${escapeHtml(ps(uiLang, 'starsEarned'))}</span></div>
          <div class="stat-box"><strong>${escapeHtml(Object.keys(report.categoryCounts).length)}</strong><span>${escapeHtml(ps(uiLang, 'categoriesExplored'))}</span></div>
        </div>

        <div class="pd-chart-box">
          <h4>${escapeHtml(ps(uiLang, 'categoriesExplored'))}</h4>
          ${CATEGORIES.filter((c) => c.id !== 'all')
            .map((c) => {
              const count = report.categoryCounts[c.id] || 0;
              const pct = Math.round((count / maxCat) * 100);
              return `
                <div class="bar-row">
                  <span class="bar-label">${c.icon} ${escapeHtml(cats[c.id])}</span>
                  <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
                  <span class="bar-val">${escapeHtml(count)}</span>
                </div>
              `;
            })
            .join('')}
        </div>

        <div class="pd-recs-box">
          <h4>💡 ${escapeHtml(ps(uiLang, 'recommendationsTitle'))}</h4>
          <ul>
            <li>🎮 <strong>${escapeHtml(resolveGameTitle(recs.nextGame, uiLang))}</strong> (${escapeHtml(cats[recs.nextGame.category])})</li>
            <li>🔄 <strong>${escapeHtml(resolveGameTitle(recs.revisionGame, uiLang))}</strong> (${escapeHtml(cats[recs.revisionGame.category])})</li>
            <li>🌿 <strong>${escapeHtml(getBeyondActivityText(recs.realWorld, uiLang).title)}</strong></li>
          </ul>
        </div>

        <div class="pd-recent-box">
          <h4>${escapeHtml(ps(uiLang, 'recentActivity'))}</h4>
          ${
            report.recent.length
              ? `<ul>${report.recent
                  .map((h) => {
                    const g = GAMES.find((x) => x.id === h.game_id);
                    const gName = g ? resolveGameTitle(g, uiLang) : `#${h.game_id}`;
                    return `<li>${escapeHtml(gName)} · ⭐+${escapeHtml(h.stars)} · ${escapeHtml(new Date(h.timestamp).toLocaleDateString())}</li>`;
                  })
                  .join('')}</ul>`
              : `<p class="demo-note">${escapeHtml(ps(uiLang, 'noActivityYet'))}</p>`
          }
        </div>
      </div>
    `;
  } else if (activeTab === 'purchases') {
    const paidGames = GAMES.filter((g) => !g.free);
    const learnLang = activeChild?.learning_language || uiLang;
    tabBody = `
      <div class="pd-section">
        <h3 class="pd-heading">🔓 ${ps(uiLang, 'purchasesTitle')}</h3>
        <p class="demo-note">${ps(uiLang, 'purchasesSubtitle')}</p>
        <p class="demo-note">${ps(uiLang, 'billingStatusNote')}</p>

        ${
          !isReg
            ? `<div class="pd-warning-box">
                <p>${ps(uiLang, 'guestPurchaseBlocked')}</p>
                <button type="button" id="pd-pur-register" class="pill-btn is-gold">${ps(uiLang, 'registerParent')}</button>
              </div>`
            : `
          <div class="pd-purchase-builder">
            <div class="pd-form-grid">
              <label>${ps(uiLang, 'primaryLangNotice')}
                <select id="pur-primary-lang">
                  ${LANGUAGES.map((l) => `<option value="${l.code}" ${l.code === learnLang ? 'selected' : ''}>${l.flag} ${l.native}</option>`).join('')}
                </select>
              </label>
              <label>${ps(uiLang, 'additionalLangNotice')}
                <select id="pur-additional-lang">
                  ${LANGUAGES.map((l) => `<option value="${l.code}" ${l.code === (learnLang === 'en-US' ? 'de-DE' : 'en-US') ? 'selected' : ''}>${l.flag} ${l.native}</option>`).join('')}
                </select>
              </label>
              <label>Target Game (for Single / Upgrade)
                <select id="pur-target-game">
                  ${paidGames.map((g) => `<option value="${g.id}">${g.emoji} ${resolveGameTitle(g, uiLang)}</option>`).join('')}
                </select>
              </label>
            </div>

            <div class="pd-warning-box">
              <strong>⚠️ ${ps(uiLang, 'permanentWarning')}</strong>
              <label class="checkbox-row">
                <input type="checkbox" id="pur-confirm-check" />
                <span>${ps(uiLang, 'confirmLangCheckbox')}</span>
              </label>
            </div>

            <p class="demo-note">${ps(uiLang, 'oneTimePaymentNote')}</p>
            <div class="pd-btn-row">
              <button type="button" class="pill-btn is-gold pur-action-btn" data-type="single">${ps(uiLang, 'buySingleBtn')}</button>
              <button type="button" class="pill-btn is-gold pur-action-btn" data-type="pack3">${ps(uiLang, 'buyPack3Btn')}</button>
              <button type="button" class="pill-btn is-gold pur-action-btn" data-type="pack5">${ps(uiLang, 'buyPack5Btn')}</button>
              <button type="button" class="pill-btn pur-upgrade-btn">${ps(uiLang, 'upgradeLangBtn')}</button>
              <button type="button" id="pd-restore-btn" class="pill-btn">${ps(uiLang, 'restorePurchasesBtn')}</button>
            </div>
            <p class="gate-error" id="pur-status" aria-live="polite"></p>
          </div>
        `
        }

        <div class="pd-entitlements-list">
          <h4>${ps(uiLang, 'entitledLanguages')}</h4>
          <div class="ent-grid">
            ${paidGames
              .map((g) => {
                const langs = store.getEntitledLanguagesForGame(g.id, false);
                return `
                  <div class="ent-item ${langs.length ? 'is-unlocked' : ''}">
                    <span>${g.emoji} ${resolveGameTitle(g, uiLang)}</span>
                    <span>${langs.length ? langs.map((lc) => getLangMeta(lc).flag).join(' ') : '🔒'}</span>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>
    `;
  } else if (activeTab === 'printables') {
    tabBody = `
      <div class="pd-section">
        <h3 class="pd-heading">🖨️ ${ps(uiLang, 'printablesTitle')}</h3>
        <p class="demo-note">${ps(uiLang, 'printablesSubtitle')}</p>
        <div class="pd-btn-row">
          ${PRINTABLE_TEMPLATES.map(
            (tpl) => `
            <button type="button" class="pill-btn is-gold print-tpl-btn" data-tpl="${tpl.id}">
              ${tpl.icon} ${tpl.id.toUpperCase()} — ${ps(uiLang, 'printWorksheetBtn')}
            </button>
          `
          ).join('')}
        </div>
        <div class="printable-preview-wrap">
          ${renderPrintablePreviewHtml('alphabet', activeChild)}
        </div>
      </div>
    `;
  } else if (activeTab === 'settings') {
    const diag = sound.getVoiceDiagnostics();
    const bullets = pl(uiLang, 'legalBullets');
    tabBody = `
      <div class="pd-section">
        <h3 class="pd-heading">🛡️ ${pl(uiLang, 'legalTitle')}</h3>
        <ul class="legal-list">${bullets.map((b) => `<li>${b}</li>`).join('')}</ul>

        <div class="voice-box">
          <h4 class="voice-title">🔊 ${pl(uiLang, 'voiceTitle')}</h4>
          <p class="demo-note">${pl(uiLang, 'voiceDesc')}</p>
          <div class="voice-grid">
            ${diag
              .map(
                (v) => `
              <div class="voice-row">
                <span class="voice-lang">${v.flag} ${escapeHtml(v.native)}</span>
                <span class="voice-status ${v.hasNativeVoice ? 'is-ok' : 'is-fallback'}">${escapeHtml(v.voiceName)}</span>
                <button type="button" class="voice-test-btn" data-lang="${escapeHtml(v.code)}">${escapeHtml(pl(uiLang, 'voiceTest'))}</button>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        ${store.isRegistered() && identity?.emailVerified && identity.uid === store.getParent()?.parent_id && store.db.guestParentAccount?.account_status === 'guest' ? `
        <section class="voice-box" aria-labelledby="pd-guest-migration-title">
          <h4 class="voice-title" id="pd-guest-migration-title">🔄 ${ps(uiLang, 'guestMigrationTitle')}</h4>
          <p class="demo-note">${ps(uiLang, 'guestMigrationDescription')}</p>
          <div class="entry-auth-row">
            <label for="pd-migration-password">${ps(uiLang, 'guestMigrationPassword')}</label>
            <input id="pd-migration-password" type="password" autocomplete="current-password" minlength="6" />
          </div>
          <div class="pd-btn-row">
            <button type="button" id="pd-migration-preview" class="pill-btn">${ps(uiLang, 'guestMigrationPreview')}</button>
            <button type="button" id="pd-migration-recover" class="pill-btn">${ps(uiLang, 'guestMigrationRecover')}</button>
          </div>
          <p class="demo-note" id="pd-migration-preview-summary" aria-live="polite"></p>
          <label class="pd-consent-row">
            <input type="checkbox" id="pd-migration-consent" />
            <span>${ps(uiLang, 'guestMigrationConsent')}</span>
          </label>
          <div class="pd-btn-row">
            <button type="button" id="pd-migration-start" class="pill-btn is-gold">${ps(uiLang, 'guestMigrationStart')}</button>
          </div>
          <p class="demo-note" id="pd-migration-status" role="status" aria-live="polite"></p>
        </section>
        ` : ''}
        <div class="pd-btn-row">
          <button type="button" id="pd-export-btn" class="pill-btn">📦 ${ps(uiLang, 'exportDataBtn')}</button>
          <button type="button" id="pd-signout-btn" class="pill-btn">🚪 ${ps(uiLang, 'signOutBtn')}</button>
          <button type="button" id="pd-delete-account-btn" class="pill-btn is-danger">🗑️ ${ps(uiLang, 'deleteAccountBtn')}</button>
        </div>
        <p class="demo-note" id="pd-settings-status" aria-live="polite"></p>
      </div>
    `;
  }

  return `
    <main class="pd-shell">
      <header class="top-bar">
        <button type="button" id="pd-back-btn" class="pill-btn">⬅️ ${ps(uiLang, 'backBtn')}</button>
        <h1 class="title-pill">🛡️ ${ps(uiLang, 'parentDashboardBtn')}</h1>
        <span></span>
      </header>

      <nav class="pd-tabs" role="tablist">
        ${tabs
          .map(
            (tb) => `
          <button type="button" role="tab" aria-selected="${tb.id === activeTab}" class="pd-tab ${tb.id === activeTab ? 'is-active' : ''}" data-tab="${tb.id}">
            ${tb.icon} ${tb.label}
          </button>
        `
          )
          .join('')}
      </nav>

      <div class="pd-content">${tabBody}</div>
    </main>
  `;
}

export function bindParentDashboardEvents({ uiLang, identity, onChangeTab, onExitDashboard, onOpenAuth, onRerender }) {
  document.getElementById('pd-back-btn')?.addEventListener('click', onExitDashboard);
  document.querySelectorAll('.pd-tab').forEach((btn) => {
    btn.addEventListener('click', () => onChangeTab(btn.dataset.tab));
  });

  document.getElementById('pd-upgrade-guest')?.addEventListener('click', () => onOpenAuth('register'));
  document.getElementById('pd-pur-register')?.addEventListener('click', () => onOpenAuth('register'));

  document.querySelectorAll('.switch-child-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.setActiveChild(btn.dataset.cid);
      onRerender();
    });
  });

  document.querySelectorAll('.del-child-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cid = btn.dataset.cid;
      const target = store.getChildren().find((c) => c.child_id === cid);
      if (!target) return;
      const levelsObj = ps(uiLang, 'levels');
      const lvl = levelsObj[target.age_level] || levelsObj[1];
      const description = `${ps(uiLang, 'deleteChildBtn')}: "${target.nickname}" (${lvl.name} · ⭐ ${target.stars || 0})`;
      askDestructiveConfirm({
        title: ps(uiLang, 'deleteChildBtn'),
        description,
        confirmLabel: ps(uiLang, 'deleteChildBtn'),
        cancelLabel: t(uiLang, 'cancel'),
        onConfirm: () => {
          store.deleteChildProfile(cid);
          onRerender();
        }
      });
    });
  });

  document.querySelectorAll('.unlock-lvl-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.unlockLevelForChild(btn.dataset.cid, Number(btn.dataset.lvl));
      sound.playSuccess();
      onRerender();
    });
  });

  document.getElementById('edit-child-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const active = store.getActiveChild();
    if (!active) return;
    store.updateChildProfile(active.child_id, {
      nickname: document.getElementById('edit-nickname')?.value,
      age_level: Number(document.getElementById('edit-age-level')?.value),
      interface_language: document.getElementById('edit-lang-interface')?.value,
      learning_language: document.getElementById('edit-lang-learning')?.value,
      audio_language: document.getElementById('edit-lang-audio')?.value
    });
    sound.playSuccess();
    onRerender();
  });

  document.getElementById('add-child-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nick = document.getElementById('new-nickname')?.value;
    const lvl = Number(document.getElementById('new-age-level')?.value || 1);
    store.createChildProfile({
      nickname: nick,
      age_level: lvl,
      interface_language: uiLang,
      learning_language: uiLang,
      audio_language: uiLang
    });
    sound.playSuccess();
    onRerender();
  });

  // Purchases
  const purStatus = document.getElementById('pur-status');
  document.querySelectorAll('.pur-action-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const checked = document.getElementById('pur-confirm-check')?.checked;
      const pLang = document.getElementById('pur-primary-lang')?.value;
      const aLang = document.getElementById('pur-additional-lang')?.value;
      const targetId = Number(document.getElementById('pur-target-game')?.value);
      if (!checked) {
        if (purStatus) purStatus.textContent = ps(uiLang, 'confirmLangCheckbox');
        sound.playOops();
        return;
      }
      if (pLang === aLang) {
        if (purStatus) purStatus.textContent = 'Primary and Additional languages must be different.';
        sound.playOops();
        return;
      }
      const type = btn.dataset.type;
      const product = PRODUCTS[type];
      const paidIds = GAMES.filter((g) => !g.free).map((g) => g.id);
      const lockedIds = paidIds.filter((id) => !store.getEntitledLanguagesForGame(id).includes(pLang));
      const chosenIds =
        type === 'single'
          ? [targetId]
          : (lockedIds.length >= product.gameCount ? lockedIds : paidIds).slice(0, product.gameCount);

      try {
        await executePurchase({ product, gameIds: chosenIds, primaryLang: pLang, additionalLang: aLang });
        sound.playFanfare();
        onRerender();
      } catch (err) {
        if (purStatus) purStatus.textContent = err.message;
      }
    });
  });

  document.querySelector('.pur-upgrade-btn')?.addEventListener('click', async () => {
    const targetId = Number(document.getElementById('pur-target-game')?.value);
    const aLang = document.getElementById('pur-additional-lang')?.value;
    try {
      await executeLanguageUpgrade({ gameId: targetId, newLanguage: aLang });
      sound.playFanfare();
      onRerender();
    } catch (err) {
      if (purStatus) purStatus.textContent = err.message;
    }
  });

  document.getElementById('pd-restore-btn')?.addEventListener('click', async () => {
    await restorePurchases();
    sound.playSuccess();
    onRerender();
  });

  // Explicit, reauthenticated guest-to-registered migration. Guest data is never deleted here.
  const migrationPreviewButton = document.getElementById('pd-migration-preview');
  const migrationStartButton = document.getElementById('pd-migration-start');
  const migrationStatus = document.getElementById('pd-migration-status');
  const migrationSummary = document.getElementById('pd-migration-preview-summary');
  let migrationPreviewCounts = null;
  let migrationBusy = false;
  let migrationCompleted = false;
  const migrationClient = migrationPreviewButton ? createDefaultGuestMigrationClient(store) : null;

  const migrationRecoverButton = document.getElementById('pd-migration-recover');
  migrationRecoverButton?.addEventListener('click', async () => {
    if (migrationBusy || migrationCompleted || !migrationClient) return;
    migrationBusy = true;
    migrationRecoverButton.disabled = true;
    if (migrationStatus) migrationStatus.textContent = '';
    try {
      const recovered = await migrationClient.recover({ identity });
      migrationPreviewCounts = recovered.counts;
      if (migrationSummary) {
        const c = recovered.counts;
        migrationSummary.textContent = `${ps(uiLang, 'guestMigrationRecovered')} ${ps(uiLang, 'guestMigrationChildren')}: ${c.children}; ${ps(uiLang, 'guestMigrationSessions')}: ${c.sessions}; ${ps(uiLang, 'guestMigrationGameProgress')}: ${c.game_progress}; ${ps(uiLang, 'guestMigrationBeyondScreen')}: ${c.beyond_screen}.`;
      }
      if (migrationStatus) migrationStatus.textContent = ps(uiLang, 'guestMigrationRecoveryReady');
    } catch (error) {
      migrationPreviewCounts = null;
      if (migrationStatus) migrationStatus.textContent = ps(uiLang, 'guestMigrationRecoveryFailed');
    } finally {
      migrationBusy = false;
      migrationRecoverButton.disabled = migrationCompleted;
    }
  });

  migrationPreviewButton?.addEventListener('click', async () => {
    if (migrationBusy || migrationCompleted || !migrationClient) return;
    migrationBusy = true;
    migrationPreviewButton.disabled = true;
    if (migrationStatus) migrationStatus.textContent = '';
    try {
      const preview = await migrationClient.preview({ identity });
      migrationPreviewCounts = preview.counts;
      if (preview.alreadyMigrated) migrationCompleted = true;
      if (migrationSummary) {
        const c = preview.counts;
        migrationSummary.textContent = preview.alreadyMigrated
          ? ps(uiLang, 'guestMigrationAlreadyVerified')
          : `${ps(uiLang, 'guestMigrationPreviewReady')} ${ps(uiLang, 'guestMigrationChildren')}: ${c.children}; ${ps(uiLang, 'guestMigrationSessions')}: ${c.sessions}; ${ps(uiLang, 'guestMigrationGameProgress')}: ${c.game_progress}; ${ps(uiLang, 'guestMigrationBeyondScreen')}: ${c.beyond_screen}.`;
      }
    } catch (error) {
      migrationPreviewCounts = null;
      if (migrationStatus) migrationStatus.textContent = ps(uiLang, 'guestMigrationPreviewFailed');
    } finally {
      migrationBusy = false;
      migrationPreviewButton.disabled = migrationCompleted;
      if (migrationStartButton) migrationStartButton.disabled = migrationCompleted;
      if (migrationRecoverButton) migrationRecoverButton.disabled = migrationCompleted;
    }
  });

  migrationStartButton?.addEventListener('click', async () => {
    if (migrationBusy || !migrationClient) return;
    const passwordInput = document.getElementById('pd-migration-password');
    const consentInput = document.getElementById('pd-migration-consent');
    const password = passwordInput?.value || '';
    if (!consentInput?.checked) {
      if (migrationStatus) migrationStatus.textContent = ps(uiLang, 'guestMigrationConsentRequired');
      return;
    }
    if (!migrationPreviewCounts) {
      if (migrationStatus) migrationStatus.textContent = ps(uiLang, 'guestMigrationPreviewFirst');
      return;
    }
    if (password.length < 6) {
      if (migrationStatus) migrationStatus.textContent = ps(uiLang, 'guestMigrationPasswordRequired');
      return;
    }
    migrationBusy = true;
    migrationStartButton.disabled = true;
    if (migrationPreviewButton) migrationPreviewButton.disabled = true;
    if (migrationStatus) migrationStatus.textContent = ps(uiLang, 'guestMigrationReauthenticating');
    try {
      const confirmedIdentity = await reauthenticateParentAccount(password, identity?.uid || null);
      passwordInput.value = '';
      if (confirmedIdentity.uid !== identity?.uid || confirmedIdentity.uid !== store.getParent()?.parent_id) {
        throw new Error('MIGRATION_PARENT_IDENTITY_CHANGED');
      }
      if (migrationStatus) migrationStatus.textContent = ps(uiLang, 'guestMigrationUploading');
      const result = await migrationClient.execute({
        identity: confirmedIdentity,
        consent: true,
        onProgress: ({ completed, total }) => {
          if (migrationStatus) migrationStatus.textContent = `${ps(uiLang, 'guestMigrationUploading')} ${completed}/${total}`;
        }
      });
      if (result.status !== 'VERIFIED') throw new Error('MIGRATION_NOT_VERIFIED');
      migrationCompleted = true;
      if (migrationStatus) migrationStatus.textContent = ps(uiLang, 'guestMigrationVerified');
      if (consentInput) consentInput.checked = false;
      migrationPreviewCounts = null;
      if (migrationStartButton) migrationStartButton.disabled = true;
      if (migrationPreviewButton) migrationPreviewButton.disabled = true;
    } catch (error) {
      passwordInput.value = '';
      const code = String(error?.code || error?.message || '');
      if (migrationStatus) {
        migrationStatus.textContent = code.includes('wrong-password') || code.includes('invalid-credential')
          ? ps(uiLang, 'guestMigrationReauthFailed')
          : ps(uiLang, 'guestMigrationFailed');
      }
    } finally {
      migrationBusy = false;
      if (migrationStartButton) migrationStartButton.disabled = migrationCompleted || !migrationPreviewCounts;
      if (migrationPreviewButton) migrationPreviewButton.disabled = migrationCompleted;
      if (migrationRecoverButton) migrationRecoverButton.disabled = migrationCompleted;
    }
  });

  // Printables
  document.querySelectorAll('.print-tpl-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      printWorksheet(btn.dataset.tpl, store.getActiveChild());
    });
  });

  // Settings & Privacy
  document.querySelectorAll('.voice-test-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.lang;
      sound.speak(pl(code, 'voiceSample'), code);
    });
  });

  document.getElementById('pd-export-btn')?.addEventListener('click', () => {
    const data = store.exportAllData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `montisprout-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('pd-signout-btn')?.addEventListener('click', async () => {
    const status = document.getElementById('pd-settings-status');
    try {
      if (store.firebaseAuthenticated) await signOutParentAccount();
      store.signOut();
      onExitDashboard();
    } catch {
      if (status) status.textContent = 'Sign-out could not be completed. Check your connection and try again.';
    }
  });

  document.getElementById('pd-delete-account-btn')?.addEventListener('click', () => {
    const parent = store.getParent();
    if (!parent) return;
    const children = store.getChildren();
    const who = parent.email ? `${ps(uiLang, 'accountSignedInAs')}: ${parent.email}` : ps(uiLang, 'accountGuestMode');
    const childSummary = children.length
      ? `${ps(uiLang, 'tabProfiles')} (${children.length}): ${children.map((c) => c.nickname).join(', ')}`
      : '';
    const description = `${ps(uiLang, 'deleteAccountBtn')}: ${[who, childSummary].filter(Boolean).join(' — ')}`;
    askDestructiveConfirm({
      title: ps(uiLang, 'deleteAccountBtn'),
      description,
      confirmLabel: ps(uiLang, 'deleteAccountBtn'),
      cancelLabel: t(uiLang, 'cancel'),
      onConfirm: () => {
        const st = document.getElementById('pd-settings-status');
        if (parent.account_status === 'registered') {
          if (st) st.textContent = ps(uiLang, 'secureDeletionPending');
          return;
        }
        store.deleteParentAccount();
        if (st) st.textContent = ps(uiLang, 'deleteConfirmMsg');
        setTimeout(() => onExitDashboard(), 600);
      }
    });
  });
}
