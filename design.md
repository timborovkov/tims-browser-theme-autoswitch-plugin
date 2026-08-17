# Product direction

The extension owns one browsing appearance: System, Dark, or Light. When a site already has a real theme, drive that theme. When it does not, optionally generate one. Native success is silent. A toolbar badge appears only while a generated theme is applied, and the user can turn that badge off forever.

## Control model

Two globals, two per-site exceptions. The popup never says inherit/on/off.

- Global mode: System / Dark / Light.
- Generate a theme if the site has no real one: on/off for everywhere.
- Per site, one flipped action: “Don’t generate on this site” or “Generate on this site.”
- Per site kill switch: disable the extension on this origin.

That covers “automatic everywhere,” “never fake,” “exempt one site,” and “off normally, on for one site” without a settings matrix.

## Site kinds

1. Standard: honors `prefers-color-scheme`, `color-scheme`, `light-dark()`, or `matchMedia`.
2. App-themed: Light/Dark in the product’s own settings (Clockify is the proving case).
3. No theme: generated CSS, clearly labeled.

## Honesty

Popup copy names generated themes. Native themes get a clean icon. Do not invert a site that already matched natively.

## Interaction

The popup is the 95% surface: short, current-tab, keyboard-clear, no decoration. Options holds the badge toggle and the same generate-if-needed default. Chrome/Edge first; Firefox can share the popup and policy.
