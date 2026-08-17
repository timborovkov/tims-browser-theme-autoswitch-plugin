import { useEffect, useState } from 'react';

import { messages } from '../../src/messages.ts';
import {
  originFromUrl,
  siteGenerateAction,
  withGenerateOverride,
  withOriginDisabled,
} from '../../src/policy/index.ts';
import { loadPreferences, savePreferences } from '../../src/storage.ts';

import type { AppearanceMode, Preferences } from '../../src/policy/index.ts';

export default function App() {
  const [prefs, setPrefs] = useState<Preferences | undefined>(undefined);
  const [origin, setOrigin] = useState<string | undefined>(undefined);

  useEffect(() => {
    void (async () => {
      const [loaded, tabs] = await Promise.all([
        loadPreferences(),
        browser.tabs.query({ active: true, currentWindow: true }),
      ]);
      setPrefs(loaded);
      const url = tabs[0]?.url;
      setOrigin(typeof url === 'string' ? originFromUrl(url) : undefined);
    })();
  }, []);

  if (!prefs) {
    return <p className="status">{messages.statusPending}</p>;
  }

  const disabled = origin !== undefined && prefs.origins[origin]?.disabled === true;
  const generateAction =
    origin === undefined ? undefined : siteGenerateAction(prefs, origin, false);
  const status = popupStatus(origin, disabled);

  async function commit(next: Preferences): Promise<void> {
    setPrefs(next);
    await savePreferences(next);
  }

  return (
    <main className="panel">
      <h1>{messages.modeLabel}</h1>
      <div className="segment" role="radiogroup" aria-label={messages.modeLabel}>
        {(['system', 'dark', 'light'] as const).map((mode) => (
          <ModeButton
            key={mode}
            mode={mode}
            selected={prefs.globalMode === mode}
            onSelect={(nextMode) => {
              void commit({ ...prefs, globalMode: nextMode });
            }}
          />
        ))}
      </div>

      <p className="status">{status}</p>

      <label className="toggle">
        <input
          type="checkbox"
          checked={prefs.generateIfNeeded}
          onChange={(event) => {
            void commit({ ...prefs, generateIfNeeded: event.target.checked });
          }}
        />
        <span>{messages.generateIfNeeded}</span>
      </label>

      {origin && generateAction === 'dont-generate-on-this-site' ? (
        <button
          type="button"
          className="secondary"
          onClick={() => {
            void commit(withGenerateOverride(prefs, origin, false));
          }}
        >
          {messages.dontGenerateOnThisSite}
        </button>
      ) : null}

      {origin && generateAction === 'generate-on-this-site' ? (
        <button
          type="button"
          className="secondary"
          onClick={() => {
            void commit(withGenerateOverride(prefs, origin, true));
          }}
        >
          {messages.generateOnThisSite}
        </button>
      ) : null}

      {origin ? (
        <button
          type="button"
          className="danger"
          onClick={() => {
            void commit(withOriginDisabled(prefs, origin, !disabled));
          }}
        >
          {disabled ? messages.enableOnThisSite : messages.disableOnThisSite}
        </button>
      ) : null}

      <button
        type="button"
        className="link"
        onClick={() => {
          void browser.runtime.openOptionsPage();
        }}
      >
        {messages.openOptions}
      </button>
    </main>
  );
}

function popupStatus(origin: string | undefined, disabled: boolean): string {
  if (origin === undefined) {
    return messages.statusUnsupported;
  }
  if (disabled) {
    return messages.statusOff;
  }
  return messages.statusPending;
}

function ModeButton({
  mode,
  selected,
  onSelect,
}: {
  mode: AppearanceMode;
  selected: boolean;
  onSelect: (mode: AppearanceMode) => void;
}) {
  const label =
    mode === 'system'
      ? messages.modeSystem
      : mode === 'dark'
        ? messages.modeDark
        : messages.modeLight;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      className={selected ? 'selected' : undefined}
      onClick={() => {
        onSelect(mode);
      }}
    >
      {label}
    </button>
  );
}
