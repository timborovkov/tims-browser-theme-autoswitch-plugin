import { DEFAULT_PREFERENCES, parsePreferences } from './policy/index.ts';

import type { Preferences } from './policy/index.ts';

const STORAGE_KEY = 'preferences';

export async function loadPreferences(): Promise<Preferences> {
  const stored = await browser.storage.local.get(STORAGE_KEY);
  return parsePreferences(stored[STORAGE_KEY]);
}

export async function savePreferences(prefs: Preferences): Promise<void> {
  await browser.storage.local.set({ [STORAGE_KEY]: prefs });
}

export function emptyPreferences(): Preferences {
  return { ...DEFAULT_PREFERENCES, origins: {} };
}
