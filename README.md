# Tim's Browser Theme Autoswitch

A Manifest V3 browser extension that stores one appearance choice — System, Dark, or Light — and applies it across websites.

When a site already has a real light/dark theme, the extension drives that theme. When it does not, you can optionally generate one. Native themes stay quiet. A toolbar badge appears only while a generated theme is on, and you can turn that badge off for good.

**Status:** early. The popup, options, and preference policy are in place. Page theming is not hooked up yet.

## Why it exists

Some sites (Clockify is the example that started this) have Light and Dark but no Auto. Chrome has no global “website appearance” control. Invert-everything extensions fake a theme even when a real one exists. This project is the missing combination: one global choice, native first, generated only when you ask, killable per site.

## Setup

Need Node 24 and pnpm 11.8+.

```sh
pnpm install
pnpm dev          # Chrome, live reload
pnpm dev:firefox  # Firefox
pnpm validate     # format, types, lint, tests, Chrome build
```

Load the unpacked extension from `.output/chrome-mv3` after `pnpm build`.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | WXT dev server for Chrome |
| `pnpm build` | Production Chrome build |
| `pnpm test` | Policy unit tests |
| `pnpm lint` | ESLint |
| `pnpm format` | Prettier write |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm validate` | Full local gate, same as CI |

## Layout

```
entrypoints/     popup, options, background, content-script stub
src/policy/      preference resolution — the product kernel
src/messages.ts  user-facing copy
src/storage.ts   browser.storage.local
docs/            architecture notes
```

## Docs

- [Product direction](./design.md)
- [Architecture](./docs/index.html)
- [Contributing](./CONTRIBUTING.md)
- [Privacy](./PRIVACY.md)
- [Roadmap](./TODO.md)

## Deployment

Not published to the Chrome Web Store yet. Ship by loading an unpacked build or a zip from `pnpm zip`.

## License

MIT. See [LICENSE](./LICENSE).
