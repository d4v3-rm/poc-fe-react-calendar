# 03 - State and Domain Guidelines

## Redux state ownership

- `calendarSlice` owns:
  - active view (`day/week/month/year`)
  - focused date
- `appointmentsSlice` owns:
  - appointment collection
  - creation/update/delete reducers
  - persistence load normalization

## Appointment model

`Appointment` includes:

- base fields (`title`, `description`, `location`, `start`, `end`, `allDay`, `color`)
- recurrence (`frequency`, `interval`, `until`)
- optional `sourceId` for generated occurrences

## Recurrence rules

1. Normalize all recurrence input (`normalizeRecurrenceRule`).
2. Never trust persisted recurrence shape without normalization.
3. Expand recurring appointments only for a requested range.
4. Keep generated occurrence identity derived from source and date.

## Filtering rules

- Filtering is controller-level behavior, not view-level behavior.
- Search must be case-insensitive and include:
  - title
  - description
  - location
- Color filtering must support an `all` option.

## Drag and drop rules

1. Serialize drag payload with a dedicated data type.
2. Preserve a clear distinction between:
   - occurrence id
   - source appointment id
3. Rescheduling updates the source appointment consistently.

## Date handling rules

- Use shared dayjs setup from `lib/date.ts`.
- Keep all persisted values as ISO strings.
- Range checks must be inclusive/exclusive in a consistent way:
  - event overlaps when end > rangeStart and start < rangeEnd
