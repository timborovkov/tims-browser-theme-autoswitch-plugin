# Agent instructions

- Read `design.md` before changing product behavior, popup copy, or the preference model.
- Fetch current WXT and Chrome extension docs before changing manifests, entrypoints, permissions, or browser APIs.
- Put appearance policy in `src/policy/`. Popup and background call that module; they do not reimplement it.
- User-facing strings live in `src/messages.ts`.
- Run `pnpm validate` after code changes. That is format, typecheck, lint, tests, and a Chrome build.
- Keep `README.md`, `TODO.md`, and `docs/index.html` aligned with what the extension actually does. When a TODO item is finished, delete it from `TODO.md`; do not tick or archive it.
- Do not collect, log, or transmit page contents or browsing history. Preferences stay in `browser.storage.local`.
