# 01 - Architecture Guidelines

## Project structure

The codebase follows a feature-first structure:

- `src/features/agenda`: page composition, views, interaction controller
- `src/features/appointments`: appointments domain and persistence
- `src/features/calendar`: view mode and focused date navigation
- `src/theme`: color system, Ant Design theme mapping, layout helpers
- `src/i18n`: language configuration and translation resources
- `src/lib`: shared technical utilities (date and range logic)

## Component boundaries

Use this separation pattern:

1. Container/page components:
   - assemble feature components
   - pass props and callbacks
2. Controller hooks:
   - orchestrate derived state and events
   - isolate interaction logic from visual components
3. View components:
   - render the view model only
   - call callbacks for actions

## Domain boundaries

- Keep domain entities in typed interfaces (`appointments/types.ts`).
- Keep recurrence, range math, date shifts, and sorting in `lib/date.ts`.
- Keep filter and drag-drop helpers in `features/agenda/utils`.

## Persistence boundaries

- Slices own storage keys and migration logic.
- Read/write localStorage in controlled points only.
- Old persisted shapes must be normalized instead of breaking load.

## Performance strategy

- Lazy load heavy views (`AgendaViewSwitcher` with `React.lazy`).
- Use manual chunking in Vite config for vendor separation.
- Prefer memoization only where it avoids real recalculation cost.
