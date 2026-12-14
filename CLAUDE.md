# Encore Frontend — Claude Code Instructions

## Project Identity

Encore is a concert and event ticketing platform.

The frontend must communicate:
- Music and live entertainment.
- Discovering events and concerts.
- A trustworthy ticket purchasing experience.
- A distinctive, modern, premium brand.

This is not a generic SaaS dashboard or admin template.

## Mandatory Instructions

Before modifying code:

1. Read `AGENTS.md`.
2. Read `DESIGN.md` for any UI-related task.
3. Inspect the existing project structure, framework, dependencies, and conventions.
4. Understand the existing component and data flow before changing anything.
5. Identify the actual scope of the requested change.

## Engineering Rules

- Preserve existing architecture unless a change is justified.
- Reuse existing components when appropriate.
- Do not introduce dependencies without a clear reason.
- Do not duplicate existing functionality.
- Do not invent backend capabilities, API responses, or product features.
- Do not replace real API data with mock data in production UI.
- Handle loading, empty, error, and success states.
- Keep components maintainable and appropriately scoped.
- Never silently remove existing functionality.

## Design Rules

- Follow `DESIGN.md` as the source of truth for Encore's visual identity.
- Avoid generic AI-generated UI patterns.
- Do not redesign every page with the same repetitive layout.
- Prioritize visual hierarchy, typography, spacing, and content quality.
- Every visual element must have a purpose.
- Prefer intentional design decisions over decorative effects.

## Before Finishing

- Run the available lint, typecheck, and build commands when applicable.
- Check responsive behavior.
- Review accessibility and interaction states.
- Report changed files, implementation decisions, and verification results.
- Explicitly report anything not tested.

## Working Behavior

- Audit before implementing.
- Make focused changes.
- Do not rewrite unrelated modules.
- Ask before destructive operations or major architectural changes.
- Never claim an implementation works without verification.