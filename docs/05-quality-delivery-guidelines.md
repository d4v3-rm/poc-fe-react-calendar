# 05 - Quality and Delivery Guidelines

## Local quality gates

Every meaningful change should pass:

1. `npm run lint`
2. `npm run typecheck`
3. `npm run test`
4. `npm run build`

## Testing strategy

Use a mixed strategy:

- pure utility tests for domain logic
- component tests for key interaction paths

Current baseline:

- Vitest
- React Testing Library
- JSDOM environment

## CI rules

The CI workflow (`.github/workflows/ci.yml`) must run:

1. install (`npm ci`)
2. lint
3. typecheck
4. test
5. build

No feature should be considered complete if it fails CI.

## Performance and bundling

- Keep lazy loading for calendar views.
- Keep manual chunk strategy in `vite.config.ts`.
- Review output chunk sizes when introducing new heavy dependencies.

## Release readiness checklist

Before creating a release candidate:

1. All gates green locally and in CI.
2. README and docs aligned with implemented behavior.
3. No dirty worktree.
4. No pending TODO for critical user paths.
