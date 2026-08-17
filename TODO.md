# TODO

Delete an item from this file when it is done. Do not tick, strike through, or archive it.

Order is priority. Finish a group before starting the next unless a later item is blocking.

## 1. Make pages change

Nothing is applied to websites yet. This is the product.

- Inject at `document_start` on http(s) pages, and skip the origin when it is disabled
- Resolve the desired mode from stored prefs + OS, then tell the page that is the scheme
- MAIN-world `matchMedia` patch for `prefers-color-scheme`
- Set `color-scheme` on `html`
- Rewrite stylesheets so `@media (prefers-color-scheme)` follows the chosen mode
- Detect whether the page actually switched; popup status becomes native / unmatched / off (drop “not hooked up yet”)

## 2. Generated themes and badge

Only after group 1, so a working native theme is never inverted.

- If native apply failed and generate-if-needed is on for this origin, apply a generated theme
- Toolbar badge only while a generated theme is active, and only if the badge setting is on
- Popup copy: “Using a generated dark/light theme”
- Never generate on a site already classified native

## 3. App-themed sites

Sites with their own Light/Dark setting (Clockify is the proving case).

- Generic heuristics: `html.dark`, `data-theme`, `data-color-mode`, common localStorage keys
- Clockify adapter that drives Clockify’s own theme, not a fake one
- If an adapter breaks, fall through to generated (when enabled) instead of silently doing nothing

## 4. Hardening

- Stop the flash of the wrong theme on load
- Keep the chosen mode across SPA navigations
- Firefox: same popup and policy; use `overrideContentColorScheme` for the global default
- Debugger / CDP engine override as an advanced opt-in only, never default

## 5. Polish

- Replace the WXT placeholder icons
- Confirm or shorten the Chrome display name (`Tim's Browser Theme Autoswitch`)
- Chrome Web Store listing (screenshots, privacy text) after theming actually works
