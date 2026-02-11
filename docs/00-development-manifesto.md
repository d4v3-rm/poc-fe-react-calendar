# 00 - Development Manifesto

## Goal

Build and evolve a calendar agenda application that is:

- modular
- type-safe
- localizable
- themable
- testable
- production-oriented

## Non negotiable constraints

1. Use the approved stack:
   - Vite
   - React + TypeScript
   - Ant Design
   - Redux Toolkit
   - React Hook Form + Zod
   - i18next + react-i18next
2. Avoid CSS/SASS files for feature styling. Styling must be controlled by:
   - Ant Design theme tokens (`src/theme/antdTheme.ts`)
   - shared layout style helpers (`src/theme/layout.ts`)
3. Do not create monolithic components. Prefer feature split by concern.
4. All user-facing copy must be localized (`src/i18n/resources.ts`).
5. Persist only app state that provides value across sessions.
6. Keep domain rules in pure utilities when possible.

## Engineering values

- Clarity over cleverness
- Predictable behavior over implicit magic
- Reuse over duplication
- Composition over inheritance
- Incremental delivery with verifiable commits

## Definition of done (high level)

A feature is done only when:

1. It follows the architecture contracts.
2. It is localized in `it` and `en`.
3. It does not introduce ad-hoc style decisions outside theme helpers.
4. It passes lint, typecheck, test, and build.
