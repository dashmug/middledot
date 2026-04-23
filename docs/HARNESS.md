# Harness

The harness is the set of guides, tools, checks, and feedback loops that lets agents work safely with less supervision.

## Feedforward Guides

- `AGENTS.md`: short entry point for agents.
- `docs/`: source of truth for product, architecture, design, testing, privacy, quality, and workflow.
- `docs/specs/template.md`: required structure for product behavior.
- `docs/plans/template.md`: execution plan structure for multi-step changes.
- `src/`: concrete examples of current topology and style.

## Feedback Sensors

- TypeScript: `npm run typecheck`.
- Oxlint: `npm run lint`.
- Oxfmt: `npm run format:check`.
- Vitest: `npm run test`.
- Playwright tablet smoke tests: `npm run test:e2e`.
- Harness invariant checks: `npm run validate:harness`.
- Full local gate: `npm run validate`.
- Make shortcuts: `make validate`, `make test`, `make lint`, and `make dev`.

## Maintenance Loop

- Promote repeated agent mistakes into docs, examples, scripts, or tests.
- Remove stale rules when the model or project no longer needs them.
- Keep `AGENTS.md` short; move detail into linked docs.
- Update specs and docs in the same change that alters behavior.
- Track known gaps in [TECH_DEBT.md](TECH_DEBT.md).

## Doc Gardening Checklist

- Check links from `AGENTS.md` and `docs/INDEX.md`.
- Confirm commands in README and docs match `package.json`.
- Archive completed plans from `docs/plans/active/` to `docs/plans/completed/`.
- Update [QUALITY.md](QUALITY.md) if the harness changes materially.
- Delete or rewrite stale guidance rather than layering contradictory rules.
