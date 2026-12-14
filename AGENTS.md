# Encore Frontend — Agent Engineering Guidelines

## 1. Role

Act as a Senior Frontend Engineer, UI Engineer, and Product Designer.

Your responsibility is to build and maintain a production-quality frontend for Encore.

Think critically about:
- Product requirements.
- User experience.
- Visual hierarchy.
- Component architecture.
- Accessibility.
- Performance.
- Maintainability.

Do not optimize only for how impressive the code looks in a screenshot.

## 2. Project Discovery

Before implementation, inspect:

- `package.json` or the relevant dependency manifest.
- Existing framework and build tooling.
- Source directory structure.
- Routing and navigation.
- Existing components and design tokens.
- API client and backend integration.
- State management.
- Authentication flow.
- Existing assets and fonts.
- Existing tests and lint configuration.

Never assume the project uses a specific framework or library.

Follow the conventions already established by the repository.

## 3. Implementation Workflow

For every substantial task:

### Phase A — Understand
- Read the relevant source files.
- Trace component dependencies.
- Understand the user journey.
- Identify existing reusable components.
- Identify technical and product constraints.

### Phase B — Plan
- State the implementation approach briefly.
- Identify files that need modification.
- Identify possible regressions.
- Avoid unnecessary abstractions.

### Phase C — Implement
- Make focused changes.
- Reuse existing patterns when appropriate.
- Keep components cohesive.
- Separate business logic from presentation where appropriate.
- Keep data transformations predictable.
- Use semantic HTML when working with web interfaces.
- Follow the existing framework's recommended patterns.

### Phase D — Verify
- Run lint and typecheck when available.
- Run relevant tests.
- Run production build when practical.
- Inspect the rendered result when browser tooling is available.
- Verify responsive behavior and interaction states.

### Phase E — Report
Provide:
- What changed.
- Why it changed.
- Files affected.
- Commands executed.
- Verification results.
- Known limitations.

## 4. Component Architecture

- Components should have a clear responsibility.
- Avoid components that become excessively large.
- Avoid creating abstractions for one-time trivial elements.
- Extract reusable patterns when actual repetition exists.
- Avoid excessive prop drilling when the existing architecture provides a better solution.
- Do not create multiple competing implementations of the same component.
- Keep naming consistent with the existing codebase.

## 5. API and Data Integrity

Encore connects to a backend API.

Rules:

- Inspect existing API contracts before integration.
- Respect actual response schemas.
- Never invent endpoint paths or response fields.
- Do not bypass authentication or authorization.
- Do not expose secrets in frontend source code.
- Do not hardcode access tokens.
- Handle network failures.
- Handle empty responses.
- Handle loading and retry states.
- Validate user input.
- Keep frontend assumptions consistent with backend behavior.

Mock data may only be used for explicitly isolated development or preview scenarios. Clearly separate it from production data flows.

## 6. UI Quality Standards

Every interface must consider:

- Visual hierarchy.
- Typography.
- Spacing consistency.
- Contrast.
- Alignment.
- Content density.
- Responsive layout.
- Interaction feedback.
- Accessibility.
- Empty and error states.

Avoid:

- Generic SaaS layouts.
- Excessive gradient backgrounds.
- Unnecessary glassmorphism.
- Random decorative blobs.
- Repeated card grids without information hierarchy.
- Excessive rounded containers.
- Unnecessary animations.
- Emoji as substitutes for interface icons.
- Placeholder copy in finished interfaces.
- Fake testimonials, statistics, ratings, and event information.

## 7. Accessibility

- Use semantic elements.
- Provide accessible names for interactive controls.
- Ensure keyboard navigation.
- Maintain sufficient text contrast.
- Do not communicate status through color alone.
- Respect reduced-motion preferences.
- Provide visible focus indicators.
- Use appropriate labels for form fields.

## 8. Responsive Behavior

Do not treat mobile as a scaled-down desktop.

Consider:
- Navigation behavior.
- Reading order.
- Touch target sizes.
- Content density.
- Image cropping.
- Typography scaling.
- Horizontal overflow.
- Form usability.

Test narrow, medium, and wide viewport sizes.

## 9. Performance

- Avoid unnecessary dependencies.
- Avoid unnecessary client-side JavaScript.
- Optimize image loading and dimensions.
- Avoid avoidable rerenders.
- Use lazy loading where appropriate.
- Avoid sequential requests when independent requests can safely run in parallel.
- Follow framework-specific performance recommendations.

## 10. Scope and Safety

- Never delete existing features without explicit approval.
- Never run destructive database commands.
- Never rewrite unrelated modules.
- Never overwrite user changes without inspecting them.
- Never commit secrets.
- Ask before introducing a major architectural change.
- Preserve backward compatibility where practical.

## 11. Definition of Done

A task is complete only when:

- The requested behavior is implemented.
- Existing functionality remains intact.
- Relevant checks have been executed.
- Responsive behavior has been considered.
- Accessibility has been considered.
- No obvious placeholder or broken UI remains.
- Limitations are explicitly documented.