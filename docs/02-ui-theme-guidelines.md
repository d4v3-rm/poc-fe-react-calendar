# 02 - UI and Theme Guidelines

## Theme centralization

Visual decisions must be centralized in:

- `src/theme/colors.ts`
- `src/theme/antdTheme.ts`
- `src/theme/layout.ts`

No hard-coded palette values should be introduced inside feature components.

## Color system rules

1. Add semantic colors in `coreColors` and `modePalettes`.
2. Expose appointment colors via `appointmentColorPalette`.
3. Keep light and dark palettes aligned by role, not by raw value.
4. Use gradient/tint logic from layout helpers for card surfaces.

## Ant Design token rules

- Component-level token overrides are the default customization path.
- New visual behavior should first be solved at token level, then via helper styles.
- Avoid ad-hoc per-component patching if a token can solve it globally.

## Icon-first interaction rules

- Prefer icon actions for repeated controls in toolbar and views.
- Every icon-only action must include:
  - `Tooltip`
  - `aria-label`
- Use localized labels for tooltip and aria text.

## Responsiveness rules

1. Use Ant Design `Row/Col/Flex/Space` for layout.
2. Avoid rigid width rules that force wrapping unless intentionally designed.
3. Keep weekly/monthly grids stable on desktop and readable on medium widths.

## Accessibility baseline

- Keyboard focus states must remain visible through tokenized outlines.
- Interactive controls must expose accessible names.
- Do not rely on color as the only signal for meaning.
