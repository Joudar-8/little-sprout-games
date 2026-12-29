import { store } from './store.js';
import { LANGUAGES } from './i18n.js';

const VALID_LANG_CODES = new Set(LANGUAGES.map((l) => l.code));

function assertSupportedLang(code, label) {
  if (!code || !VALID_LANG_CODES.has(code)) {
    throw new Error(`Unsupported ${label} language: ${String(code || '')}`);
  }
}

export const PRODUCTS = {
  single: {
    id: 'montisprout_single_game',
    type: 'single_game',
    gameCount: 1,
    priceEur: 1.99,
    priceLabel: '€1.99'
  },
  pack3: {
    id: 'montisprout_pack_3',
    type: 'bundle_3',
    gameCount: 3,
    priceEur: 3.99,
    priceLabel: '€3.99'
  },
  pack5: {
    id: 'montisprout_pack_5',
    type: 'bundle_5',
    gameCount: 5,
    priceEur: 5.99,
    priceLabel: '€5.99'
  },
  langUpgrade: {
    id: 'montisprout_lang_upgrade',
    type: 'language_upgrade',
    gameCount: 1,
    priceEur: 0.79,
    priceLabel: '€0.79'
  }
};

function getNativeBillingPlugin() {
  if (typeof window !== 'undefined' && window.Capacitor?.Plugins?.MontiBilling) {
    return window.Capacitor.Plugins.MontiBilling;
  }
  return null;
}

export async function executePurchase({ product, gameIds, primaryLang, additionalLang }) {
  if (!store.isRegistered()) {
    throw new Error('Parent account required before purchase');
  }
  if (!primaryLang || !additionalLang || primaryLang === additionalLang) {
    throw new Error('Please select two distinct languages (Primary + Additional)');
  }
  assertSupportedLang(primaryLang, 'primary');
  assertSupportedLang(additionalLang, 'additional');
  if (!Array.isArray(gameIds) || gameIds.length === 0) {
    throw new Error('No games selected for purchase.');
  }

  const nativePlugin = getNativeBillingPlugin();
  let purchaseToken = `local_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  if (nativePlugin && typeof nativePlugin.purchase === 'function') {
    const result = await nativePlugin.purchase({
      productId: product.id,
      gameIds,
      primaryLang,
      additionalLang
    });
    if (result?.cancelled) {
      throw new Error('Purchase cancelled');
    }
    if (result?.purchaseToken) {
      purchaseToken = result.purchaseToken;
    }
  }

  return store.recordPurchase({
    productId: product.id,
    productName: product.id,
    productType: product.type,
    gameIds,
    primaryLang,
    additionalLang,
    purchaseToken,
    priceEur: product.priceEur
  });
}

export async function executeLanguageUpgrade({ gameId, newLanguage }) {
  if (!store.isRegistered()) {
    throw new Error('Parent account required before purchase');
  }
  assertSupportedLang(newLanguage, 'upgrade');
  if (store.getEntitledLanguagesForGame(gameId, false).includes(newLanguage)) {
    throw new Error('This language is already unlocked for the selected game.');
  }

  const nativePlugin = getNativeBillingPlugin();
  let purchaseToken = `upg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  if (nativePlugin && typeof nativePlugin.purchase === 'function') {
    const result = await nativePlugin.purchase({
      productId: PRODUCTS.langUpgrade.id,
      gameIds: [gameId],
      primaryLang: newLanguage
    });
    if (result?.cancelled) {
      throw new Error('Purchase cancelled');
    }
    if (result?.purchaseToken) {
      purchaseToken = result.purchaseToken;
    }
  }

  store.addLanguageUpgrade({ gameId, newLanguage, purchaseToken });
}

export async function restorePurchases() {
  const nativePlugin = getNativeBillingPlugin();
  if (nativePlugin && typeof nativePlugin.restorePurchases === 'function') {
    const res = await nativePlugin.restorePurchases();
    if (Array.isArray(res?.purchases)) {
      res.purchases.forEach((p) => {
        try {
          store.recordPurchase(p);
        } catch {
          // ignore duplicate or unauthenticated
        }
      });
    }
  }
  return store.db.entitlements.filter(
    (e) => e.parent_id === store.db.parentAccount?.parent_id
  );
}
