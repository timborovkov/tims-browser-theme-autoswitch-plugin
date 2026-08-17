import { DEFAULT_PREFERENCES } from './defaults.ts';
import { APPEARANCE_MODES } from './types.ts';

import type { AppearanceMode, OriginSettings, Preferences } from './types.ts';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseAppearanceMode(value: unknown): AppearanceMode | undefined {
  return APPEARANCE_MODES.find((mode) => mode === value);
}

function parseOriginSettings(value: unknown): OriginSettings | undefined {
  if (!isRecord(value)) {
    return undefined;
  }

  const settings: OriginSettings = {};
  if (value.disabled === true) {
    settings.disabled = true;
  }
  if (value.generate === 'on' || value.generate === 'off') {
    settings.generate = value.generate;
  }
  return Object.keys(settings).length > 0 ? settings : {};
}

export function parsePreferences(value: unknown): Preferences {
  if (!isRecord(value)) {
    return { ...DEFAULT_PREFERENCES, origins: {} };
  }

  const origins: Record<string, OriginSettings> = {};
  if (isRecord(value.origins)) {
    for (const [origin, settings] of Object.entries(value.origins)) {
      const parsed = parseOriginSettings(settings);
      if (parsed && Object.keys(parsed).length > 0) {
        origins[origin] = parsed;
      }
    }
  }

  return {
    globalMode: parseAppearanceMode(value.globalMode) ?? DEFAULT_PREFERENCES.globalMode,
    generateIfNeeded:
      typeof value.generateIfNeeded === 'boolean'
        ? value.generateIfNeeded
        : DEFAULT_PREFERENCES.generateIfNeeded,
    showGeneratedBadge:
      typeof value.showGeneratedBadge === 'boolean'
        ? value.showGeneratedBadge
        : DEFAULT_PREFERENCES.showGeneratedBadge,
    origins,
  };
}
