import { messages } from '../messages.ts';

import type { OriginSettings, Preferences, Scheme, SiteGenerateAction, TabView } from './types.ts';

export function originFromUrl(url: string): string | undefined {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return undefined;
    }
    return parsed.origin;
  } catch {
    return undefined;
  }
}

export function resolveDesiredMode(prefs: Preferences, osScheme: Scheme): Scheme {
  return prefs.globalMode === 'system' ? osScheme : prefs.globalMode;
}

export function isOriginDisabled(prefs: Preferences, origin: string): boolean {
  return prefs.origins[origin]?.disabled === true;
}

export function resolveGenerate(prefs: Preferences, origin: string): boolean {
  const override = prefs.origins[origin]?.generate;
  if (override === 'on') {
    return true;
  }
  if (override === 'off') {
    return false;
  }
  return prefs.generateIfNeeded;
}

export function shouldShowBadge(prefs: Preferences, view: TabView): boolean {
  return prefs.showGeneratedBadge && view.extensionEnabled && view.usedGeneratedTheme;
}

export function statusCopy(view: TabView): string {
  if (!view.extensionEnabled) {
    return messages.statusOff;
  }
  if (view.usedGeneratedTheme) {
    return view.desiredMode === 'dark'
      ? messages.statusGeneratedDark
      : messages.statusGeneratedLight;
  }
  if (view.nativeMatched) {
    return view.desiredMode === 'dark' ? messages.statusNativeDark : messages.statusNativeLight;
  }
  return view.desiredMode === 'dark' ? messages.statusMissingDark : messages.statusMissingLight;
}

export function siteGenerateAction(
  prefs: Preferences,
  origin: string,
  nativeMatched: boolean,
): SiteGenerateAction | undefined {
  if (isOriginDisabled(prefs, origin) || nativeMatched) {
    return undefined;
  }
  return resolveGenerate(prefs, origin) ? 'dont-generate-on-this-site' : 'generate-on-this-site';
}

export function withOriginDisabled(
  prefs: Preferences,
  origin: string,
  disabled: boolean,
): Preferences {
  return patchOrigin(prefs, origin, (current) => {
    if (disabled) {
      current.disabled = true;
    } else {
      delete current.disabled;
    }
  });
}

export function withGenerateOverride(
  prefs: Preferences,
  origin: string,
  wantGenerate: boolean,
): Preferences {
  return patchOrigin(prefs, origin, (current) => {
    if (wantGenerate === prefs.generateIfNeeded) {
      delete current.generate;
    } else {
      current.generate = wantGenerate ? 'on' : 'off';
    }
  });
}

function patchOrigin(
  prefs: Preferences,
  origin: string,
  mutate: (current: OriginSettings) => void,
): Preferences {
  const current: OriginSettings = { ...prefs.origins[origin] };
  mutate(current);

  const rest = Object.fromEntries(Object.entries(prefs.origins).filter(([key]) => key !== origin));

  if (Object.keys(current).length === 0) {
    return { ...prefs, origins: rest };
  }

  return { ...prefs, origins: { ...rest, [origin]: current } };
}
