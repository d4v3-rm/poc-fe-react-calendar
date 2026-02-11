# 06 - Git Workflow Guidelines

## Commit philosophy

Use incremental commits that tell a coherent story.

Preferred order:

1. feature/domain change
2. tests and tooling
3. CI or infra updates
4. docs updates

## Commit message style

Use concise conventional-style messages, for example:

- `feat(agenda): add recurring event expansion`
- `test: add controller filter coverage`
- `ci: run lint typecheck test build`
- `docs: update recurrence behavior notes`

## Staging rules

- Stage only files related to the current logical change.
- Avoid mixing refactor and behavior change in the same commit.
- Keep generated files (`package-lock.json`) only when dependency graph changed.

## Branch hygiene

1. Keep branch rebased or regularly synced with main.
2. Resolve conflicts deliberately, never with destructive resets.
3. Verify final `git status` before pushing.

## Pull request checklist

Before opening PR:

1. Link change scope to one clear objective.
2. Provide proof of validation (lint/typecheck/test/build).
3. Mention user-visible behavior changes.
4. Mention risks and follow-up items if any.

## Recovery rule

If unexpected unrelated file changes appear during work:

1. stop
2. inspect diff
3. isolate intended changes before commit
