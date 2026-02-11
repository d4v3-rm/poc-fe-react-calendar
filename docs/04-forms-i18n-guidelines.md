# 04 - Forms and i18n Guidelines

## Form stack

All forms should follow this contract:

1. `react-hook-form` for state management
2. `zod` for schema validation
3. `@hookform/resolvers/zod` for integration
4. Ant Design fields rendered through `Controller`

## Validation rules

- Define schema close to the form component.
- Keep user-facing validation text localized.
- Cross-field constraints must be implemented in schema refinement.
- Date constraints must use normalized date utilities.

## Localized copy rules

All visible text must come from `src/i18n/resources.ts`:

- titles
- labels
- placeholders
- errors
- tooltip text
- aria labels for icon-only actions

## Translation key strategy

- Group by domain (`common`, `views`, `form`, `panel`, `preferences`, `seeds`).
- Keep same key structure in `it` and `en`.
- Never add keys in one language only.

## Locale behavior rules

- Selected language is persisted.
- dayjs locale must be synced with i18n language.
- Ant Design locale must follow active language.

## Content quality checks

Before release:

1. No broken or corrupted characters in translation files.
2. No hard-coded copy inside feature components.
3. No untranslated fallback visible in runtime.
