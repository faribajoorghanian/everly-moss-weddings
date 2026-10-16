/**
 * Storage adapter for site content.
 *
 * The prototype persists content in localStorage. To move to a real backend
 * later, re-implement load/save/clear against your API — nothing else in the
 * app needs to change (ContentProvider only talks to these three functions).
 */

const STORAGE_KEY = "em-content-v1";

export function load() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || typeof parsed.version !== "number") {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function save(content) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    return { ok: true };
  } catch (error) {
    // Most likely a quota overflow from uploaded data-URL images.
    return { ok: false, error };
  }
}

export function clear() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
