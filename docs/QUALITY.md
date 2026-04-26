# Quality

Quality means future agents can safely understand, modify, test, and validate the project.

## Review Checklist

- The change is backed by a spec or updates one.
- The task has clear success criteria, constraints, and stopping conditions.
- Product behavior is child-safe and privacy-preserving.
- Tablet portrait and landscape needs are considered.
- Touch targets remain large enough.
- New logic has unit or component tests.
- New critical flows have browser coverage where practical.
- Docs changed when behavior, commands, architecture, or constraints changed.
- `npm run validate:harness` passes.
- The strongest relevant validation was run and results were recorded.

## Quality Score

Current harness quality: 7/10.

Reasons:

- Clear docs, specs, plans, and validation entry points exist.
- Minimal app, unit test, and tablet smoke test exist.
- Some architecture boundaries are documented but not yet mechanically enforced.
- Accessibility automation is documented as future work rather than fully wired.

Update this score when harness capability materially improves or regresses.
