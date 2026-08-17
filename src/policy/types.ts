export const APPEARANCE_MODES = ['system', 'dark', 'light'] as const;
export type AppearanceMode = (typeof APPEARANCE_MODES)[number];

export const SCHEMES = ['dark', 'light'] as const;
export type Scheme = (typeof SCHEMES)[number];

export const GENERATE_OVERRIDES = ['inherit', 'on', 'off'] as const;
export type GenerateOverride = (typeof GENERATE_OVERRIDES)[number];

export interface OriginSettings {
  disabled?: boolean;
  generate?: Exclude<GenerateOverride, 'inherit'>;
}

export interface Preferences {
  globalMode: AppearanceMode;
  generateIfNeeded: boolean;
  showGeneratedBadge: boolean;
  origins: Record<string, OriginSettings>;
}

export interface TabView {
  origin: string;
  desiredMode: Scheme;
  extensionEnabled: boolean;
  nativeMatched: boolean;
  usedGeneratedTheme: boolean;
}

export type SiteGenerateAction = 'generate-on-this-site' | 'dont-generate-on-this-site';
