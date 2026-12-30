import { normalizeLang } from './i18n.js';

const DB_KEY = 'montisprout_db_v2';
const LEGACY_STARS = 'lsg_stars';
const LEGACY_UNLOCKED = 'lsg_unlocked_ids';
const LEGACY_LANG = 'lsg_lang';

function uid(prefix) {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

function defaultDb() {
  const legacyLang = normalizeLang(localStorage.getItem(LEGACY_LANG) || 'en-US');
  const legacyStars = Number(localStorage.getItem(LEGACY_STARS) || 0);
  const legacyUnlocked = JSON.parse(localStorage.getItem(LEGACY_UNLOCKED) || '[]');

  const db = {
    version: 2,
    entryCompleted: false,
    parentAccount: null,
    guestParentAccount: null,
    registeredAccounts: [], // local registry for sign-in / guest upgrade
    activeChildId: null,
    childProfiles: [],
    gameProgress: [],
    learningHistory: [],
    beyondScreenCompleted: {},
    purchases: [],
    entitlements: [],
    updatedAt: new Date().toISOString()
  };

  // Preserve legacy progress seamlessly if user had previous stars/unlocks
  if (legacyStars > 0 || legacyUnlocked.length > 0) {
    const guestParentId = uid('guest');
    const childId = uid('child');
    db.parentAccount = {
      parent_id: guestParentId,
      email: null,
      account_status: 'guest',
      email_verified: false,
      terms_accepted_at: null,
      created_at: new Date().toISOString()
    };
    db.childProfiles.push({
      child_id: childId,
      parent_id: guestParentId,
      nickname: 'Sprout',
      age_level: 1,
      unlocked_levels: [1],
      interface_language: legacyLang,
      learning_language: legacyLang,
      audio_language: legacyLang,
      stars: legacyStars,
      achievements: legacyStars >= 5 ? ['first_sprout'] : [],
      created_at: new Date().toISOString()
    });
    db.activeChildId = childId;
    legacyUnlocked.forEach((gid) => {
      db.entitlements.push({
        entitlement_id: uid('ent'),
        parent_id: guestParentId,
        game_id: Number(gid),
        language_code: legacyLang,
        source_purchase_id: 'legacy_migration',
        created_at: new Date().toISOString()
      });
    });
  }

  return db;
}

class MontiStore {
  constructor() {
    this.firebaseAuthenticated = false;
    this.db = this.load();
  }

  load() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.version === 2) {
          let scrubbed = false;
          if (!Object.prototype.hasOwnProperty.call(parsed, 'guestParentAccount')) {
            parsed.guestParentAccount = null;
            scrubbed = true;
          }
          for (const account of parsed.registeredAccounts || []) {
            if (Object.prototype.hasOwnProperty.call(account, 'password_hash')) {
              delete account.password_hash;
              scrubbed = true;
            }
          }
          if (scrubbed) localStorage.setItem(DB_KEY, JSON.stringify(parsed));
          return parsed;
        }
      }
    } catch {
      // ignore parse errors
    }
    const fresh = defaultDb();
    this.save(fresh);
    return fresh;
  }

  save(target = this.db) {
    target.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(DB_KEY, JSON.stringify(target));
    } catch {
      // ignore storage quota errors
    }
  }

  getParent() {
    return this.db.parentAccount;
  }

  isRegistered() {
    return Boolean(this.db.parentAccount && this.db.parentAccount.account_status === 'registered');
  }

  isEntryCompleted() {
    if (this.db.parentAccount?.account_status === 'registered' && !this.firebaseAuthenticated) return false;
    return Boolean(this.db.entryCompleted && this.db.parentAccount && this.getActiveChild());
  }

  setFirebaseAuthState(identity) {
    const parent = this.db.parentAccount;
    this.firebaseAuthenticated = Boolean(parent?.account_status === 'registered' && identity?.emailVerified && identity.uid === parent.parent_id);
    if (parent?.account_status === 'registered') {
      parent.email_verified = this.firebaseAuthenticated;
      this.db.entryCompleted = Boolean(this.firebaseAuthenticated && this.getActiveChild());
      this.save();
    }
    return this.firebaseAuthenticated;
  }

  getChildren() {
    if (!this.db.parentAccount) return [];
    if (this.db.parentAccount.account_status === 'registered' && !this.firebaseAuthenticated) return [];
    return this.db.childProfiles.filter((c) =>
      c.parent_id === this.db.parentAccount.parent_id
      && (this.db.parentAccount.account_status !== 'registered' || c.cloud_synced === true)
    );
  }

  getActiveChild() {
    const children = this.getChildren();
    if (!children.length) return null;
    return children.find((c) => c.child_id === this.db.activeChildId) || children[0];
  }

  mergeCloudChildProfiles(parentId, cloudChildren) {
    if (!this.firebaseAuthenticated || this.db.parentAccount?.account_status !== 'registered'
      || this.db.parentAccount.parent_id !== parentId || !Array.isArray(cloudChildren)) {
      throw new Error('A matching authenticated parent session is required to merge cloud profiles.');
    }

    const cloudIds = new Set(cloudChildren.map((child) => child.child_id));
    const existingById = new Map(this.db.childProfiles.map((child) => [child.child_id, child]));

    this.db.childProfiles = this.db.childProfiles.map((child) => {
      if (child.parent_id !== parentId || child.cloud_synced !== true || cloudIds.has(child.child_id)) return child;
      return { ...child, cloud_synced: false };
    });

    for (const remoteChild of cloudChildren) {
      const existing = existingById.get(remoteChild.child_id);
      const merged = {
        ...remoteChild,
        stars: existing?.stars || 0,
        achievements: existing?.achievements || [],
        cloud_synced: true
      };
      const index = this.db.childProfiles.findIndex((child) => child.child_id === remoteChild.child_id);
      if (index >= 0) this.db.childProfiles[index] = merged;
      else this.db.childProfiles.push(merged);
    }

    const available = this.db.childProfiles.filter((child) =>
      child.parent_id === parentId && child.cloud_synced === true
    );
    if (!available.some((child) => child.child_id === this.db.activeChildId)) {
      this.db.activeChildId = available[0]?.child_id || null;
    }
    this.db.entryCompleted = Boolean(available.length);
    this.save();
    return available;
  }

  markChildCloudSynced(childId) {
    const child = this.db.childProfiles.find((item) => item.child_id === childId);
    if (!child || this.db.parentAccount?.account_status !== 'registered'
      || child.parent_id !== this.db.parentAccount.parent_id || !this.firebaseAuthenticated) {
      throw new Error('The child profile cannot be marked as synced for this parent session.');
    }
    child.cloud_synced = true;
    this.db.entryCompleted = true;
    this.save();
    return child;
  }

  setActiveChild(childId) {
    this.db.activeChildId = childId;
    this.db.entryCompleted = true;
    this.save();
  }

  continueAsGuest(defaultLang = 'en-US') {
    const lang = normalizeLang(defaultLang);
    if (this.db.parentAccount?.account_status === 'registered' && !this.firebaseAuthenticated) {
      this.db.parentAccount = null;
      this.db.activeChildId = null;
    }
    if (!this.db.parentAccount && this.db.guestParentAccount) {
      this.db.parentAccount = this.db.guestParentAccount;
      this.db.guestParentAccount = null;
    }
    if (!this.db.parentAccount) {
      this.db.parentAccount = {
        parent_id: uid('guest'),
        email: null,
        account_status: 'guest',
        email_verified: false,
        terms_accepted_at: null,
        created_at: new Date().toISOString()
      };
    }
    if (this.getChildren().length === 0) {
      const child = this.createChildProfile({
        nickname: 'Sprout',
        age_level: 1,
        interface_language: lang,
        learning_language: lang,
        audio_language: lang
      });
      this.db.activeChildId = child.child_id;
    }
    this.db.entryCompleted = true;
    this.save();
    return this.db.parentAccount;
  }

  setFirebaseParent(identity, { termsAcceptedAt = null } = {}) {
    if (!identity || typeof identity.uid !== 'string' || !identity.uid.trim()) throw new TypeError('A Firebase identity is required.');
    const parentId = identity.uid;
    this.firebaseAuthenticated = Boolean(identity.emailVerified);
    const email = String(identity.email || '').trim().toLowerCase();
    const previousParent = this.db.parentAccount;
    // Preserve guest and legacy local data separately. Cloud migration is a
    // later, explicit-consent workflow and must not happen during sign-in.
    if (previousParent?.account_status === 'guest') this.db.guestParentAccount = previousParent;
    this.db.parentAccount = {
      parent_id: parentId, email: email || null, account_status: 'registered',
      email_verified: Boolean(identity.emailVerified), terms_accepted_at: termsAcceptedAt || (previousParent?.parent_id === parentId ? previousParent.terms_accepted_at : null) || null,
      created_at: previousParent?.parent_id === parentId ? previousParent.created_at : new Date().toISOString()
    };
    const children = this.getChildren();
    this.db.activeChildId = children[0]?.child_id || null;
    this.db.entryCompleted = Boolean(identity.emailVerified && children.length);
    this.save();
    return this.db.parentAccount;
  }
  // Local password authentication is retired; Firebase Auth is the sole credential provider.
  registerParent() { throw new Error('Parent registration must use Firebase Authentication.'); }
  signInParent() { throw new Error('Parent sign-in must use Firebase Authentication.'); }

  signOut() {
    this.firebaseAuthenticated = false;
    this.db.entryCompleted = false;
    this.save();
  }

  createChildProfile({ nickname, age_level = 1, interface_language, learning_language, audio_language }) {
    if (!this.db.parentAccount) {
      this.continueAsGuest(interface_language || 'en-US');
    }
    const level = Math.min(3, Math.max(1, Number(age_level) || 1));
    const child = {
      child_id: uid('child'),
      parent_id: this.db.parentAccount.parent_id,
      nickname: String(nickname || 'Sprout').trim().slice(0, 24) || 'Sprout',
      age_level: level,
      unlocked_levels: [1, ...(level >= 2 ? [2] : []), ...(level >= 3 ? [3] : [])],
      interface_language: normalizeLang(interface_language || 'en-US'),
      learning_language: normalizeLang(learning_language || interface_language || 'en-US'),
      audio_language: normalizeLang(audio_language || learning_language || interface_language || 'en-US'),
      stars: 0,
      achievements: [],
      created_at: new Date().toISOString(),
      cloud_synced: this.db.parentAccount.account_status !== 'registered'
    };
    this.db.childProfiles.push(child);
    this.db.activeChildId = child.child_id;
    this.save();
    return child;
  }

  updateChildProfile(childId, updates) {
    const child = this.db.childProfiles.find((c) => c.child_id === childId);
    if (!child) return null;
    if (updates.nickname !== undefined) {
      child.nickname = String(updates.nickname).trim().slice(0, 24) || child.nickname;
    }
    if (updates.age_level !== undefined) {
      const lvl = Math.min(3, Math.max(1, Number(updates.age_level) || 1));
      child.age_level = lvl;
      // Ensure selected level and lower levels are unlocked; never delete progress
      const set = new Set(child.unlocked_levels || [1]);
      for (let i = 1; i <= lvl; i++) set.add(i);
      child.unlocked_levels = [...set].sort();
    }
    if (updates.interface_language !== undefined) {
      child.interface_language = normalizeLang(updates.interface_language);
    }
    if (updates.learning_language !== undefined) {
      child.learning_language = normalizeLang(updates.learning_language);
    }
    if (updates.audio_language !== undefined) {
      child.audio_language = normalizeLang(updates.audio_language);
    }
    this.save();
    return child;
  }

  unlockLevelForChild(childId, level) {
    const child = this.db.childProfiles.find((c) => c.child_id === childId);
    if (!child) return;
    const set = new Set(child.unlocked_levels || [1]);
    set.add(Number(level));
    child.unlocked_levels = [...set].sort();
    this.save();
  }

  isLevelUnlocked(child, level) {
    if (!child) return level === 1;
    if (level <= child.age_level) return true;
    return (child.unlocked_levels || [1]).includes(level);
  }

  recordGameCompletion({
    childId, gameId, category, level, starsEarned = 3, durationSeconds = 45,
    eventId = null, completedAt = null
  }) {
    const child = this.db.childProfiles.find((c) => c.child_id === childId);
    if (!child) return { status: 'child_not_found' };

    // The learning-history ID is the durable idempotency key. Replaying the
    // same completion after a crash must not award stars or play counts twice.
    if (eventId !== null) {
      if (typeof eventId !== 'string' || !/^[0-9a-f-]{36}$/i.test(eventId)) {
        throw new TypeError('A valid completion event ID is required.');
      }
      const existing = this.db.learningHistory.find((entry) => entry.id === eventId);
      if (existing) {
        const samePayload = existing.child_id === childId
          && existing.game_id === gameId
          && existing.category === category
          && existing.level === level
          && existing.stars === starsEarned
          && existing.duration_seconds === durationSeconds;
        if (!samePayload) throw new Error('COMPLETION_EVENT_ID_CONFLICT');
        return { status: 'already_applied', eventId };
      }
    }

    const parsedCompletion = completedAt === null ? Date.now() : Date.parse(completedAt);
    if (!Number.isFinite(parsedCompletion)) throw new TypeError('A valid completion timestamp is required.');
    const now = new Date(parsedCompletion).toISOString();
    child.stars = (child.stars || 0) + starsEarned;

    let gp = this.db.gameProgress.find((p) => p.child_id === childId && p.game_id === gameId);
    if (!gp) {
      gp = {
        child_id: childId,
        game_id: gameId,
        category,
        progress: 100,
        stars: starsEarned,
        completion_status: 'completed',
        play_count: 1,
        total_seconds: durationSeconds,
        last_played: now,
        updated_at: now
      };
      this.db.gameProgress.push(gp);
    } else {
      gp.stars += starsEarned;
      gp.play_count += 1;
      gp.total_seconds += durationSeconds;
      gp.completion_status = 'completed';
      gp.last_played = now;
      gp.updated_at = now;
    }

    this.db.learningHistory.push({
      id: eventId || uid('hist'),
      child_id: childId,
      game_id: gameId,
      category,
      level,
      stars: starsEarned,
      duration_seconds: durationSeconds,
      timestamp: now
    });

    // Keep legacy stars synced for single-child convenience
    localStorage.setItem(LEGACY_STARS, String(child.stars));
    this.save();
    return { status: 'applied', eventId };
  }

  getWeeklyReport(childId) {
    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const history = this.db.learningHistory.filter(
      (h) => h.child_id === childId && new Date(h.timestamp).getTime() >= sevenDaysAgo
    );
    const totalSeconds = history.reduce((acc, h) => acc + (h.duration_seconds || 0), 0);
    const starsEarned = history.reduce((acc, h) => acc + (h.stars || 0), 0);
    const categoryCounts = {};
    const gameIds = new Set();
    history.forEach((h) => {
      categoryCounts[h.category] = (categoryCounts[h.category] || 0) + 1;
      gameIds.add(h.game_id);
    });
    return {
      activitiesCompleted: history.length,
      minutesSpent: Math.max(history.length > 0 ? 1 : 0, Math.round(totalSeconds / 60)),
      starsEarned,
      uniqueGames: gameIds.size,
      categoryCounts,
      recent: history.slice(-8).reverse()
    };
  }

  toggleBeyondScreen(childId, activityId) {
    if (!this.db.beyondScreenCompleted[childId]) {
      this.db.beyondScreenCompleted[childId] = {};
    }
    if (this.db.beyondScreenCompleted[childId][activityId]) {
      delete this.db.beyondScreenCompleted[childId][activityId];
    } else {
      this.db.beyondScreenCompleted[childId][activityId] = new Date().toISOString();
    }
    this.save();
  }

  isBeyondScreenCompleted(childId, activityId) {
    return Boolean(this.db.beyondScreenCompleted?.[childId]?.[activityId]);
  }

  getEntitledLanguagesForGame(gameId, isFree = false) {
    if (isFree) return ['ar', 'en-US', 'en-GB', 'fr-FR', 'sk-SK', 'cs-CZ', 'de-DE', 'hu-HU'];
    const parentId = this.db.parentAccount?.parent_id;
    if (!parentId) return [];
    const langs = this.db.entitlements
      .filter((e) => e.parent_id === parentId && e.game_id === Number(gameId))
      .map((e) => e.language_code);
    return [...new Set(langs)];
  }

  isGameUnlockedForLanguage(game, learningLang) {
    if (game.free) return true;
    const entitled = this.getEntitledLanguagesForGame(game.id, false);
    return entitled.includes(normalizeLang(learningLang));
  }

  recordPurchase({ productId, productName, productType, gameIds, primaryLang, additionalLang, purchaseToken, priceEur }) {
    const parentId = this.db.parentAccount?.parent_id;
    if (!parentId || this.db.parentAccount.account_status !== 'registered') {
      throw new Error('Parent account required before purchase');
    }

    const pLang = normalizeLang(primaryLang);
    const aLang = additionalLang ? normalizeLang(additionalLang) : null;
    const purchaseId = uid('pur');
    const now = new Date().toISOString();

    // Prevent duplicate purchase token
    if (purchaseToken && this.db.purchases.some((p) => p.purchase_token === purchaseToken)) {
      return null;
    }

    const purchase = {
      purchase_id: purchaseId,
      parent_id: parentId,
      product_id: productId,
      product_name: productName,
      product_type: productType,
      game_ids: gameIds,
      primary_language: pLang,
      additional_language: aLang,
      purchase_token: purchaseToken || uid('tok'),
      purchase_status: 'purchased',
      price_eur: priceEur,
      created_at: now
    };
    this.db.purchases.push(purchase);

    gameIds.forEach((gid) => {
      [pLang, aLang].filter(Boolean).forEach((lc) => {
        const exists = this.db.entitlements.some(
          (e) => e.parent_id === parentId && e.game_id === Number(gid) && e.language_code === lc
        );
        if (!exists) {
          this.db.entitlements.push({
            entitlement_id: uid('ent'),
            parent_id: parentId,
            game_id: Number(gid),
            language_code: lc,
            source_purchase_id: purchaseId,
            created_at: now
          });
        }
      });
    });

    this.save();
    return purchase;
  }

  addLanguageUpgrade({ gameId, newLanguage, purchaseToken }) {
    const parentId = this.db.parentAccount?.parent_id;
    if (!parentId || this.db.parentAccount.account_status !== 'registered') {
      throw new Error('Parent account required before purchase');
    }
    const lang = normalizeLang(newLanguage);
    const purchaseId = uid('upg');
    const now = new Date().toISOString();

    this.db.purchases.push({
      purchase_id: purchaseId,
      parent_id: parentId,
      product_id: `lang_upgrade_${gameId}_${lang}`,
      product_name: `Language Upgrade (${lang})`,
      product_type: 'language_upgrade',
      game_ids: [Number(gameId)],
      primary_language: lang,
      additional_language: null,
      purchase_token: purchaseToken || uid('tok'),
      purchase_status: 'purchased',
      price_eur: 0.79,
      created_at: now
    });

    const exists = this.db.entitlements.some(
      (e) => e.parent_id === parentId && e.game_id === Number(gameId) && e.language_code === lang
    );
    if (!exists) {
      this.db.entitlements.push({
        entitlement_id: uid('ent'),
        parent_id: parentId,
        game_id: Number(gameId),
        language_code: lang,
        source_purchase_id: purchaseId,
        created_at: now
      });
    }
    this.save();
  }

  deleteChildProfile(childId) {
    this.db.childProfiles = this.db.childProfiles.filter((c) => c.child_id !== childId);
    this.db.gameProgress = this.db.gameProgress.filter((p) => p.child_id !== childId);
    this.db.learningHistory = this.db.learningHistory.filter((h) => h.child_id !== childId);
    delete this.db.beyondScreenCompleted[childId];
    const remaining = this.getChildren();
    this.db.activeChildId = remaining.length ? remaining[0].child_id : null;
    if (!this.db.activeChildId) this.db.entryCompleted = false;
    this.save();
  }

  deleteParentAccount() {
    const parentId = this.db.parentAccount?.parent_id;
    if (!parentId) return;
    const childIds = this.db.childProfiles.filter((c) => c.parent_id === parentId).map((c) => c.child_id);
    this.db.childProfiles = this.db.childProfiles.filter((c) => c.parent_id !== parentId);
    this.db.gameProgress = this.db.gameProgress.filter((p) => !childIds.includes(p.child_id));
    this.db.learningHistory = this.db.learningHistory.filter((h) => !childIds.includes(h.child_id));
    childIds.forEach((cid) => delete this.db.beyondScreenCompleted[cid]);
    this.db.purchases = this.db.purchases.filter((p) => p.parent_id !== parentId);
    this.db.entitlements = this.db.entitlements.filter((e) => e.parent_id !== parentId);
    this.db.registeredAccounts = this.db.registeredAccounts.filter((a) => a.parent_id !== parentId);
    this.db.parentAccount = null;
    this.db.activeChildId = null;
    this.db.entryCompleted = false;
    localStorage.removeItem(LEGACY_STARS);
    localStorage.removeItem(LEGACY_UNLOCKED);
    this.save();
  }

  exportAllData() {
    const parentId = this.db.parentAccount?.parent_id;
    const children = this.getChildren();
    const childIds = children.map((c) => c.child_id);
    return {
      exportedAt: new Date().toISOString(),
      parentAccount: this.db.parentAccount,
      childProfiles: children,
      gameProgress: this.db.gameProgress.filter((p) => childIds.includes(p.child_id)),
      learningHistory: this.db.learningHistory.filter((h) => childIds.includes(h.child_id)),
      purchases: this.db.purchases.filter((p) => p.parent_id === parentId),
      entitlements: this.db.entitlements.filter((e) => e.parent_id === parentId)
    };
  }
}

export const store = new MontiStore();
