# Technical Debt

Track known gaps here so they are visible to future agents.

## Current Debt

- Architecture dependency direction is documented but not mechanically enforced.
- Automated accessibility checks are not yet wired into `npm run validate`.
- No visual regression testing exists.
- No playable multiplication loop exists; this is intentionally deferred to a future spec.
- No local progress persistence exists; this is intentionally deferred to a future spec.

## Debt Policy

- Keep entries concrete and actionable.
- Link debt to a spec or plan when work begins.
- Remove entries when resolved.
- Promote recurring debt into a validation check when practical.
