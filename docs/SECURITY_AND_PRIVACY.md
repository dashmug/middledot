# Security And Privacy

Middle Dot is for children, so privacy and safety are product requirements, not optional hardening.

## Defaults

- No ads.
- No third-party trackers.
- No social sharing.
- No student names, emails, locations, school data, or persistent identifiers.
- No backend services unless an approved spec requires them.
- Local-only progress is preferred until a spec justifies sync.

## Future Work Requiring Privacy Review

- Accounts or profiles.
- Analytics or telemetry.
- Cloud sync.
- Teacher dashboards.
- Classroom or school identifiers.
- Exportable progress reports.
- Any third-party SDK.

## Secrets

Never commit `.env` files, API keys, tokens, private certificates, or service credentials. If a future integration requires secrets, add `.env.example` with names only and document setup without real values.

## Child Safety Product Rules

- Avoid dark patterns and manipulative urgency.
- Do not shame students for mistakes.
- Do not expose public leaderboards by default.
- Do not encourage sharing personal information.
