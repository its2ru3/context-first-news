---
name: Context-First News System
colors:
  surface: '#fdf8f8'
  surface-dim: '#ddd9d8'
  surface-bright: '#fdf8f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f3f2'
  surface-container: '#f1edec'
  surface-container-high: '#ebe7e6'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#444748'
  inverse-surface: '#313030'
  inverse-on-surface: '#f4f0ef'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#0053cf'
  on-secondary: '#ffffff'
  secondary-container: '#316dec'
  on-secondary-container: '#fefcff'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#2f1500'
  on-tertiary-container: '#c76c00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#dae2ff'
  secondary-fixed-dim: '#b2c5ff'
  on-secondary-fixed: '#001848'
  on-secondary-fixed-variant: '#003fa3'
  tertiary-fixed: '#ffdcc3'
  tertiary-fixed-dim: '#ffb77d'
  on-tertiary-fixed: '#2f1500'
  on-tertiary-fixed-variant: '#6e3900'
  background: '#fdf8f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
  surface-base: '#FCFAF8'
  surface-morphic: rgba(255, 255, 255, 0.7)
  border-subtle: rgba(0, 0, 0, 0.08)
  text-editorial: '#1A1A1A'
  text-muted: '#666666'
  sector-active: '#121212'
  sector-inactive: '#F3F4F6'
typography:
  display-story:
    fontFamily: newsreader
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-h1:
    fontFamily: newsreader
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-h2:
    fontFamily: newsreader
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-reading:
    fontFamily: workSans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.7'
  body-ui:
    fontFamily: workSans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  metadata:
    fontFamily: inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  reading-column: 680px
  gutter: 24px
  stack-gap: 64px
  card-padding: 24px
---

# Context-First News Design PRD

## Design Goal

Build a fast, aesthetic, India-focused editorial website that feels premium without feeling heavy. The experience should be immersive at the top, practical deeper down, and calm throughout.

The design should not look like a generic card grid. It should feel like a modern reading product built around daily sector-wise explainers.

## Visual Direction

### Overall Feel

- Premium editorial.
- Calm and trustworthy.
- Fast and lightweight.
- App-like on mobile.
- Subtle morphism, not full glassmorphism.

### Avoid

- Heavy frosted-glass surfaces everywhere.
- Purple/blue gradient SaaS look.
- Cluttered news portal layouts.
- Huge decorative backgrounds that slow down loading.
- Excessive hover animations.
- Distracting typography experiments.

## Performance-Aware Morphism

Use subtle morphism only where it improves hierarchy:

- Sticky bottom sector nav.
- Article metadata panel.
- Small context boxes inside article pages.
- Optional header overlay on story hero sections.

Avoid applying `backdrop-filter` to many repeated cards or full-page sections. Large blurred transparent layers can make scrolling feel slow on mid-range mobile devices.

Preferred approach:

- Solid or near-solid editorial backgrounds.
- Thin borders.
- Soft shadows.
- Slight translucency.
- Limited blur, low radius, and only on fixed or small components.

## Homepage Layout

### First Viewport

The first viewport should show the active sector’s Story of the Day.

Required elements:

- Sector label.
- Date.
- Read time.
- Strong headline.
- Short plain-language setup.
- One primary action to read the full article.
- A small hint that more stories continue below.

The page should not start with a marketing hero. The story is the product.

### Scrolling Story Stack

After the first story, show recent stories from the same sector.

Behavior:

- First three stories should each get a large full-page or near-full-page layout.
- Each story should have a distinct editorial composition but share the same design system.
- Use gentle reveal/hover states, not loud animation.
- Keep text readable and stable on all screen sizes.

### Top Stories Section

After three large story sections, show a top stories area.

Rules:

- It lists only top/past stories from the currently selected sector.
- Use a grid/list hybrid that supports scanning.
- Cards can have subtle hover lift, border change, or image zoom.
- Do not use heavy glass cards for the entire grid.
- Include enough metadata to make each story understandable: sector, date, read time, and one-line context.

## Bottom Sector Navigation

### Purpose

The bottom nav is the main sector switcher. It should feel smooth and useful, not decorative.

### Mobile

- Sticky at the bottom of the viewport.
- Horizontal swipe.
- Show 2-3 sector buttons at a time.
- Active sector should be clearly highlighted.
- Use a subtle morphic surface with restrained blur.
- Keep touch targets comfortable.

### Desktop

- Sticky bottom bar remains available.
- Show 5-7 sector buttons depending on viewport width.
- When the cursor is over the nav, mouse wheel or trackpad vertical scroll should move the sector nav horizontally instead of scrolling the page.
- Outside the nav, page scrolling works normally.
- Add optional left/right affordances only if the scroll position is not obvious.

### Sector Button Behavior

- Selecting a sector updates the homepage story stack and top stories section.
- The active sector should remain visible after selection.
- Sector labels must not wrap awkwardly.
- Long names can use shorter labels in the nav while preserving full names elsewhere.

Suggested short labels:

- Politics
- Economy
- Business
- Tech
- Infra
- Law
- Crime
- World
- Defense
- Climate
- Society
- Rural

## Article Page

### Article Design

The article page should use excellent typography with subtle morphism.

Recommended layout:

- Clean article header with sector, date, read time, headline, and simple version.
- Main article column optimized for reading.
- Context modules for timeline, key terms, why it matters, and sources.
- Subtle morphic treatment for side/context modules only.
- Strong spacing and readable line length.

### Typography

- Use a high-quality editorial serif or readable modern sans for headlines.
- Use a highly readable body font.
- Do not use distracting type effects.
- Keep body text generous but not oversized.
- Make section headings clear and calm.

## Interactions

Use small interactions that make the app feel alive:

- Story card hover: slight lift, border contrast, or image scale.
- Active sector: smooth highlight movement.
- Article context boxes: subtle hover/focus state.
- Scroll hints: minimal and optional.

Do not use interactions that block reading or make the page feel like a demo.

## Accessibility

- Maintain strong contrast.
- Support keyboard navigation for sector tabs.
- Support reduced motion.
- Keep focus states visible.
- Avoid content hidden only behind hover.
- Ensure bottom nav does not cover article actions or text on mobile.

## Performance Requirements

- Homepage should feel instant on repeat visits.
- Avoid heavy client components unless interaction requires them.
- Lazy-load below-the-fold images.
- Use optimized images with fixed dimensions or aspect ratios.
- Keep animation CSS-based where possible.
- Avoid large background videos or repeated blur layers.
