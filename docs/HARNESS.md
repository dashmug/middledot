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

## GPT-5.5 Agent Practices

These rules keep the repository harness aligned with the [OpenAI GPT-5.5 prompt guidance](https://developers.openai.com/api/docs/guides/prompt-guidance) while preserving the local spec-driven workflow.

- Frame tasks by outcome first: state the target behavior, success criteria, constraints, and available context before prescribing implementation steps.
- Prefer decision rules over broad process mandates. Use absolute language only for real invariants such as child safety, privacy, required output fields, or destructive actions.
- Define stopping conditions for agent work: stop when validation passes, when the requested behavior is demonstrably complete, or when a blocker affects product behavior, privacy, architecture, or user data.
- Be explicit about reuse, ownership, tests, and acceptance criteria for coding tasks. Point agents to existing modules, specs, and commands instead of relying on implicit repo knowledge.
- Keep collaboration guidance concise and task-oriented. Personality or tone guidance should not replace clear goals, tool rules, validation requirements, or blocker handling.
- When adding model-specific harness guidance, record why it exists and remove it once it no longer helps the current model or workflow.

## Doc Gardening Checklist

- Check links from `AGENTS.md` and `docs/INDEX.md`.
- Confirm commands in README and docs match `package.json`.
- Archive completed plans from `docs/plans/active/` to `docs/plans/completed/`.
- Update [QUALITY.md](QUALITY.md) if the harness changes materially.
- Delete or rewrite stale guidance rather than layering contradictory rules.
