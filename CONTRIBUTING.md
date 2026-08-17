# Contributing

This is an early Manifest V3 browser extension. Prefer small vertical slices: policy and tests first, then UI, then page theming.

## Setup

Need Node 24 and pnpm 11.8+. Clone, then:

```sh
pnpm install
pnpm validate
```

Load the unpacked Chrome build from `.output/chrome-mv3` after `pnpm build`, or run `pnpm dev` for a live reload session.

## Change flow

1. Create a focused branch.
2. Put preference and badge rules in `src/policy/` with tests. Do not fork that logic in the popup.
3. Add or update user-facing strings in `src/messages.ts`.
4. Update `README.md` and `TODO.md` in the same change when behavior or limitations move. Remove finished items from `TODO.md`; do not tick them.
5. Run `pnpm validate` before opening a pull request.

Local and CI gates:

```sh
pnpm format:check
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm validate   # all of the above
```

Review responses should either change the code or explain why the current behavior is intentional. Do not request `debugger` or broad host permissions unless the slice actually injects into pages.
