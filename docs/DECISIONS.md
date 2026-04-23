# Decisions

Use ADRs in `docs/adrs/` for decisions that affect architecture, privacy, data, dependencies, or long-term product direction.

## Current Decisions

- Use TypeScript, React, and Vite for a legible tablet-first frontend scaffold.
- Use npm as the package manager because no existing package manager was present.
- Use Oxlint for linting.
- Keep game behavior minimal until future specs define it.
- Prefer local-first progress by default.

## When To Add An ADR

- Choosing a new framework, backend, database, or analytics provider.
- Changing architecture topology.
- Adding persistent storage or user data.
- Adding dependencies with broad product or maintenance impact.
- Choosing a pedagogical model that shapes multiple features.
