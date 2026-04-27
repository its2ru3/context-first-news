# Context-First News: Design PRD

## Design Objective

Build a fast editorial interface that feels premium but lightweight.  
Design must prioritize readability, hierarchy, and navigation clarity over visual effects.

## Visual System

- Style: editorial, calm, high-contrast, restrained.
- Morphism: subtle only on small surfaces (nav, metadata/context cards).
- Typography: strong headline serif + highly readable body sans.
- Avoid: heavy glass layers, oversized decorative effects, noisy animation.

Source references:

- `docs/color_scheme.md`
- `docs/Design/main_page/`
- `docs/Design/article_page/`
- `docs/Design/technology_page/`

## Homepage Specification

Section order:

1. Story of the Day (active sector)
2. Two additional large story sections (same sector)
3. Top stories area (same sector only)

Required behavior:

- First viewport must show story content, not marketing copy.
- Top stories must not mix sectors.
- Layout should be scan-friendly and stable across screen sizes.

## Bottom Sector Navigation

Shared requirements:

- Sticky bottom bar.
- Horizontal scrolling/swiping.
- Selected sector state is persistent and obvious.

Mobile:

- Show roughly 2-3 sector buttons at a time.
- Buttons must remain tappable with no crowding.

Desktop:

- Show roughly 5-7 sector buttons at a time.
- Mouse wheel over nav can map to horizontal nav scroll.
- Outside nav, normal page scroll remains unchanged.

## Story Page Specification

- Header metadata: sector, date, read time.
- Main article column optimized for reading width.
- Context modules: timeline, key terms, why it matters, sources.
- Morphism only on support modules, not entire page surfaces.

## Accessibility and Performance Constraints

- Visible keyboard focus and predictable tab order.
- Respect `prefers-reduced-motion`.
- Keep interactions lightweight and non-blocking.
- Avoid repeated `backdrop-filter` on large/scrolling surfaces.
- Use fixed image ratios/sizing to avoid layout shift.
