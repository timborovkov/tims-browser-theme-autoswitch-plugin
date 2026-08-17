import { describe, expect, it } from 'vitest';

import { DEFAULT_PREFERENCES } from './defaults.ts';
import { parsePreferences } from './parse.ts';
import {
  isOriginDisabled,
  originFromUrl,
  resolveDesiredMode,
  resolveGenerate,
  shouldShowBadge,
  siteGenerateAction,
  statusCopy,
  withGenerateOverride,
  withOriginDisabled,
} from './resolve.ts';

import type { Preferences, TabView } from './types.ts';

const origin = 'https://clockify.me';

function prefs(overrides: Partial<Preferences> = {}): Preferences {
  return {
    ...DEFAULT_PREFERENCES,
    origins: {},
    ...overrides,
  };
}

function view(overrides: Partial<TabView> = {}): TabView {
  return {
    origin,
    desiredMode: 'dark',
    extensionEnabled: true,
    nativeMatched: false,
    usedGeneratedTheme: false,
    ...overrides,
  };
}

describe('originFromUrl', () => {
  it('returns the origin for http(s) pages', () => {
    expect(originFromUrl('https://clockify.me/tracker')).toBe(origin);
  });

  it('ignores browser-internal pages', () => {
    expect(originFromUrl('chrome://extensions')).toBeUndefined();
    expect(originFromUrl('about:blank')).toBeUndefined();
  });
});

describe('resolveDesiredMode', () => {
  it('follows the OS when global mode is system', () => {
    expect(resolveDesiredMode(prefs({ globalMode: 'system' }), 'dark')).toBe('dark');
    expect(resolveDesiredMode(prefs({ globalMode: 'system' }), 'light')).toBe('light');
  });

  it('ignores the OS when the global mode is forced', () => {
    expect(resolveDesiredMode(prefs({ globalMode: 'dark' }), 'light')).toBe('dark');
    expect(resolveDesiredMode(prefs({ globalMode: 'light' }), 'dark')).toBe('light');
  });
});

describe('generate default plus per-site flip', () => {
  it('uses the global default when the origin has no override', () => {
    expect(resolveGenerate(prefs({ generateIfNeeded: true }), origin)).toBe(true);
    expect(resolveGenerate(prefs({ generateIfNeeded: false }), origin)).toBe(false);
  });

  it('lets one site generate while the default is off', () => {
    const next = withGenerateOverride(prefs({ generateIfNeeded: false }), origin, true);
    expect(resolveGenerate(next, origin)).toBe(true);
    expect(next.origins[origin]?.generate).toBe('on');
  });

  it('exempts one site when the default is on', () => {
    const next = withGenerateOverride(prefs({ generateIfNeeded: true }), origin, false);
    expect(resolveGenerate(next, origin)).toBe(false);
    expect(next.origins[origin]?.generate).toBe('off');
  });

  it('stores inherit by deleting the override when it matches the default', () => {
    const exempted = withGenerateOverride(prefs({ generateIfNeeded: true }), origin, false);
    const restored = withGenerateOverride(exempted, origin, true);
    expect(restored.origins[origin]).toBeUndefined();
  });

  it('offers Generate on this site when the default would not generate', () => {
    expect(siteGenerateAction(prefs({ generateIfNeeded: false }), origin, false)).toBe(
      'generate-on-this-site',
    );
  });

  it('offers Don’t generate on this site when the default would generate', () => {
    expect(siteGenerateAction(prefs({ generateIfNeeded: true }), origin, false)).toBe(
      'dont-generate-on-this-site',
    );
  });

  it('hides the generate action when native theming already matched', () => {
    expect(siteGenerateAction(prefs(), origin, true)).toBeUndefined();
  });
});

describe('kill switch and badge', () => {
  it('disables an origin without changing the global default', () => {
    const next = withOriginDisabled(prefs(), origin, true);
    expect(isOriginDisabled(next, origin)).toBe(true);
    expect(next.generateIfNeeded).toBe(true);
  });

  it('shows a badge only for an active generated theme', () => {
    expect(shouldShowBadge(prefs(), view({ usedGeneratedTheme: true }))).toBe(true);
    expect(shouldShowBadge(prefs(), view({ nativeMatched: true }))).toBe(false);
    expect(
      shouldShowBadge(prefs({ showGeneratedBadge: false }), view({ usedGeneratedTheme: true })),
    ).toBe(false);
  });
});

describe('status copy', () => {
  it('is silent about native themes in the toolbar sense and names them in the popup', () => {
    expect(statusCopy(view({ nativeMatched: true }))).toBe("Using this site's dark theme");
  });

  it('names generated themes explicitly', () => {
    expect(statusCopy(view({ usedGeneratedTheme: true }))).toBe('Using a generated dark theme');
  });

  it('says off when the origin is disabled', () => {
    expect(statusCopy(view({ extensionEnabled: false }))).toBe('Off on this site');
  });
});

describe('parsePreferences', () => {
  it('returns defaults for garbage input', () => {
    expect(parsePreferences(null).globalMode).toBe('system');
    expect(parsePreferences('nope').generateIfNeeded).toBe(true);
  });

  it('keeps known fields and drops unknown origin flags', () => {
    const parsed = parsePreferences({
      globalMode: 'dark',
      generateIfNeeded: false,
      showGeneratedBadge: false,
      origins: {
        [origin]: { disabled: true, generate: 'on', extra: true },
      },
    });
    expect(parsed).toEqual({
      globalMode: 'dark',
      generateIfNeeded: false,
      showGeneratedBadge: false,
      origins: {
        [origin]: { disabled: true, generate: 'on' },
      },
    });
  });
});
