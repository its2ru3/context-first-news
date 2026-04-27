# Context-First News: Product PRD

## Product Definition

Context-First News is an India-focused explainer product with one primary story per day per sector.  
The product is not a breaking-news feed. It is a structured reading product for context-first understanding.

## Finalized Decisions

- Model: one daily story per sector (not one story total).
- Geography: India-first for V1.
- Taxonomy: fixed 12 non-overlapping sectors; each story has one primary sector.
- Homepage: first 3 stories are curated large sections; top stories are sector-scoped.
- Scope priority: reading experience first, platform features later (auth/subscriptions/admin can follow).

## Target Audience

- Students and early-career professionals following current affairs.
- Readers who want simple explainers without jargon.
- Policy, business, law, and tech readers tracking sector-specific developments.

## Sector Taxonomy (V1)

1. Politics & Governance
2. Economy & Finance
3. Business & Markets
4. Technology & Startups
5. Infrastructure & Urban Development
6. Law, Constitution & Courts
7. Crime & Public Safety
8. Foreign Affairs & Geopolitics
9. Defense & National Security
10. Environment, Climate & Energy
11. Health, Education & Society
12. Agriculture & Rural India

Short nav labels:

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

## User Experience Requirements

Homepage:

- Story of the Day for active sector in first viewport.
- Next two stories shown as large curated sections.
- After first three, show top stories grid/list for active sector only.
- Sticky bottom sector navigation with horizontal movement.

Story page:

- Show sector/date/read time/headline/simple version clearly.
- Include context modules: timeline, key terms, why it matters, sources.
- Keep reading layout scannable and calm.

## Editorial Requirements

Writing style:

- Start from zero context.
- Explain jargon at first use.
- Keep sections short and narrative.
- Focus on clarity over opinionated framing.

Required story structure:

1. The simple version
2. What happened
3. How we got here
4. Why it matters
5. Who is affected
6. What happens next
7. Timeline
8. Key terms
9. Sources

## Success Criteria (V1)

- Reader can switch sectors and immediately understand the day’s story.
- Top stories always match selected sector.
- Mobile reading is usable without layout crowding.
- Page load and scroll performance remain smooth on mid-range devices.

## Linked Specs

- Stack and runtime decisions: `docs/TECH_STACK.md`
- UI and interaction requirements: `docs/DESIGN_PRD.md`
- Visual references: `docs/Design/`
