import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';

import { messages } from '../../src/messages.ts';
import { loadPreferences, savePreferences } from '../../src/storage.ts';

import '../popup/style.css';

import type { Preferences } from '../../src/policy/index.ts';

function Options() {
  const [prefs, setPrefs] = useState<Preferences | undefined>(undefined);

  useEffect(() => {
    void loadPreferences().then(setPrefs);
  }, []);

  if (!prefs) {
    return <p className="status">{messages.statusPending}</p>;
  }

  return (
    <main className="panel">
      <h1>{messages.optionsTitle}</h1>
      <p className="status">{messages.optionsIntro}</p>
      <label className="toggle">
        <input
          type="checkbox"
          checked={prefs.generateIfNeeded}
          onChange={(event) => {
            const next = { ...prefs, generateIfNeeded: event.target.checked };
            setPrefs(next);
            void savePreferences(next);
          }}
        />
        <span>{messages.generateIfNeeded}</span>
      </label>
      <label className="toggle">
        <input
          type="checkbox"
          checked={prefs.showGeneratedBadge}
          onChange={(event) => {
            const next = { ...prefs, showGeneratedBadge: event.target.checked };
            setPrefs(next);
            void savePreferences(next);
          }}
        />
        <span>{messages.showGeneratedBadge}</span>
      </label>
    </main>
  );
}

const root = document.getElementById('root');
if (!root) {
  throw new Error('Options root element is missing');
}

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <Options />
  </React.StrictMode>,
);
