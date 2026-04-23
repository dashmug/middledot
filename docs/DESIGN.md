# Design

Middle Dot should feel like a calm, playful learning tool made for a tablet, not a generic SaaS app.

## Visual Direction

- Warm classroom materials: paper, sand, mint, fern, coral, and ink.
- Big rounded surfaces and clear hierarchy.
- High contrast text on light backgrounds.
- Friendly without visual noise or overstimulation.
- Avoid generic purple gradients and default web-app styling.

## Tablet Interaction Rules

- Primary touch targets should be at least 56px high.
- Layouts must work in portrait and landscape.
- Avoid hover-only interactions.
- Avoid tiny controls near screen edges.
- Important actions should be reachable with either hand.

## Accessibility Rules

- Use semantic HTML before ARIA.
- Maintain readable contrast.
- Preserve visible focus states.
- Respect `prefers-reduced-motion`.
- Never require speed for core learning progress unless a spec explicitly defines a timed mode.

## Feedback Tone

- Correct answers should feel reinforcing.
- Incorrect answers should be framed as retryable learning moments.
- Avoid red-heavy shame states, harsh sounds, public rankings, or failure language.

## Current Tokens

The first token set lives in `src/styles/tokens.css`. Update this doc when tokens gain product meaning or new interaction states.
