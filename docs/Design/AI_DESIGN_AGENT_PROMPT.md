# AI Design Agent Prompt

Use these files as source of truth:

- `docs/PRODUCT_PRD.md`
- `docs/DESIGN_PRD.md`
- `docs/TECH_STACK.md`
- `docs/color_scheme.md`

Design and implement the frontend for Context-First News with these fixed constraints:

- India-focused, one primary story per day per sector.
- 12 fixed sectors with short nav labels.
- Homepage order: Story of the Day, two large sector stories, then sector-only top stories.
- Sticky bottom sector navigation with clear active state.
- Subtle morphism only on small UI surfaces.
- Excellent readability and restrained visual style.
- Fast render, minimal client JS, no heavy animation dependency.

Required outputs:

1. Responsive homepage with sector switching.
2. Story page with context modules (timeline, key terms, why it matters, sources).
3. Reusable component structure (no raw HTML dump from mockups).
4. Performance-safe styling and interactions.

Non-negotiable implementation rules:

- Keep public reading views server-first/static where possible.
- Use `Next/Image` and stable aspect ratios.
- Avoid repeated heavy blur overlays.
- Do not build a marketing landing page first; build the reading product first.
