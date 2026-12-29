/**
 * Shared safe HTML escaping and small utility helpers for MontiSprout.
 */

const HTML_ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

/**
 * Escapes untrusted text before interpolating into HTML templates or attributes.
 * @param {unknown} value
 * @returns {string}
 */
export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => HTML_ESCAPE_MAP[ch]);
}

/**
 * Computes a salted SHA-256 hex digest using the standard Web Crypto API.
 * Used for local-device parent password verification (never reversible Base64).
 * @param {string} password
 * @param {string} saltHex
 * @returns {Promise<string>}
 */
export async function hashPasswordSha256(password, saltHex) {
  const input = `${saltHex}:${password}`;
  if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
    const data = new TextEncoder().encode(input);
    const digest = await crypto.subtle.digest('SHA-256', data);
    const bytes = new Uint8Array(digest);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }
  throw new Error('Secure password hashing (Web Crypto API) is unavailable in this browser environment.');
}

/**
 * Generates a random 16-byte hex salt for local password hashing.
 * @returns {string}
 */
export function generateSaltHex() {
  const bytes = new Uint8Array(16);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    throw new Error('Cryptographically secure random generator is unavailable.');
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Computes legacy Base64 encoding ONLY for migrating existing local v2 accounts on sign-in.
 * @param {string} password
 * @returns {string}
 */
export function legacyEncodePassword(password) {
  try {
    return btoa(unescape(encodeURIComponent(password || '')));
  } catch {
    return '';
  }
}
