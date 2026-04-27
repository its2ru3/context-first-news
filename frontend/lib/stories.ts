export type Sector = {
  id: string
  label: string
  name: string
  description: string
}

export type TimelineItem = {
  date: string
  text: string
}

export type KeyTerm = {
  term: string
  meaning: string
}

export type Story = {
  slug: string
  sectorId: string
  title: string
  summary: string
  simpleVersion: string
  whyItMatters: string
  affected: string
  next: string
  date: string
  readTime: number
  editor: string
  imageUrl: string
  imageAlt: string
  sections: {
    heading: string
    body: string[]
  }[]
  timeline: TimelineItem[]
  keyTerms: KeyTerm[]
  sources: string[]
}

export const sectors: Sector[] = [
  {
    id: 'politics',
    label: 'Politics',
    name: 'Politics & Governance',
    description: 'Power, public administration, elections, Parliament, and government decisions.',
  },
  {
    id: 'economy',
    label: 'Economy',
    name: 'Economy & Finance',
    description: 'Budgets, inflation, taxes, RBI, public finance, and the macro picture.',
  },
  {
    id: 'business',
    label: 'Business',
    name: 'Business & Markets',
    description: 'Companies, markets, industries, trade, jobs, and corporate strategy.',
  },
  {
    id: 'tech',
    label: 'Tech',
    name: 'Technology & Startups',
    description: "Digital policy, startups, AI, chips, platforms, and India's tech economy.",
  },
  {
    id: 'infra',
    label: 'Infra',
    name: 'Infrastructure & Urban Development',
    description: 'Transport, cities, roads, rail, ports, housing, and public works.',
  },
  {
    id: 'law',
    label: 'Law',
    name: 'Law, Constitution & Courts',
    description: 'Courts, rights, constitutional questions, legal reform, and institutions.',
  },
  {
    id: 'crime',
    label: 'Crime',
    name: 'Crime & Public Safety',
    description: 'Public safety, policing, investigations, cybercrime, and justice systems.',
  },
  {
    id: 'world',
    label: 'World',
    name: 'Foreign Affairs & Geopolitics',
    description: "India's place in the world, diplomacy, trade blocs, and regional power.",
  },
  {
    id: 'defense',
    label: 'Defense',
    name: 'Defense & National Security',
    description: 'Military, borders, internal security, procurement, and strategy.',
  },
  {
    id: 'climate',
    label: 'Climate',
    name: 'Environment, Climate & Energy',
    description: 'Climate change, power, pollution, conservation, and energy transition.',
  },
  {
    id: 'society',
    label: 'Society',
    name: 'Health, Education & Society',
    description: 'Public health, education, social change, welfare, and everyday India.',
  },
  {
    id: 'rural',
    label: 'Rural',
    name: 'Agriculture & Rural India',
    description: 'Farming, rural livelihoods, food systems, water, and village economies.',
  },
]

const imageBySector: Record<string, { url: string; alt: string }> = {
  politics: {
    url: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1400&q=80',
    alt: 'A government building with columns in warm daylight',
  },
  economy: {
    url: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1400&q=80',
    alt: 'Indian currency notes arranged on a table',
  },
  business: {
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80',
    alt: 'Modern office buildings seen from street level',
  },
  tech: {
    url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80',
    alt: 'A close view of electronic circuit boards',
  },
  infra: {
    url: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=80',
    alt: 'Urban infrastructure and a bridge structure',
  },
  law: {
    url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1400&q=80',
    alt: 'A judge gavel and law books',
  },
  crime: {
    url: 'https://images.unsplash.com/photo-1453873531674-2151bcd01707?auto=format&fit=crop&w=1400&q=80',
    alt: 'Police tape in an urban setting',
  },
  world: {
    url: 'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1400&q=80',
    alt: 'A globe showing Asia and surrounding regions',
  },
  defense: {
    url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1400&q=80',
    alt: 'A formal institutional building seen from a distance',
  },
  climate: {
    url: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1400&q=80',
    alt: 'Power lines crossing a green landscape',
  },
  society: {
    url: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1400&q=80',
    alt: 'Students in a classroom with notebooks',
  },
  rural: {
    url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80',
    alt: 'Agricultural field under open sky',
  },
}

const storyBlueprints: Record<string, Omit<Story, 'imageUrl' | 'imageAlt'>> = {
  politics: {
    slug: 'why-state-funding-debate-is-back',
    sectorId: 'politics',
    title: 'Why the debate over state funding is back in Indian politics',
    summary:
      'A simple look at why political funding reform keeps returning, and why it is so difficult to fix.',
    simpleVersion:
      'India is again debating how political parties should receive money. The simple issue is this: elections need funds, but voters also need to know who is influencing parties.',
    whyItMatters:
      'Political money quietly shapes campaign promises, candidate choices, and public trust in institutions.',
    affected:
      'Voters, parties, donors, election watchdogs, and anyone affected by policy decisions after elections.',
    next: 'Watch whether reform proposals focus on disclosure, donation limits, public funding, or all three.',
    date: 'Apr 26, 2026',
    readTime: 8,
    editor: 'Context Desk',
    sections: [
      {
        heading: 'What happened',
        body: [
          'The political funding question has returned because every major election raises the same discomfort: parties spend huge sums, but the public often gets only a partial picture of where the money came from.',
          'This is not only about corruption. It is about trust. If a company, group, or wealthy individual funds politics, citizens want to know whether later policy choices are being shaped by public interest or private access.',
        ],
      },
      {
        heading: 'How we got here',
        body: [
          'India has tried different rules over time: caps on candidate spending, disclosure requirements, tax incentives, and formal banking routes. Each solved one problem while leaving another open.',
          'The deeper problem is that elections are expensive, parties need money constantly, and informal political spending is hard to measure.',
        ],
      },
      {
        heading: 'What to watch next',
        body: [
          'The practical question is not whether money will leave politics. It will not. The question is whether the system can make political money visible, auditable, and fair enough for voters to trust.',
        ],
      },
    ],
    timeline: [
      { date: '1951', text: 'India holds its first general election under universal adult franchise.' },
      { date: '1990s', text: 'Campaign finance becomes a bigger public issue as election costs rise.' },
      { date: 'Now', text: 'Funding transparency is again central to election reform debates.' },
    ],
    keyTerms: [
      { term: 'Disclosure', meaning: 'Rules that require parties or donors to reveal political contributions.' },
      { term: 'Public funding', meaning: 'A model where the state pays some election costs to reduce private dependence.' },
    ],
    sources: ['Election Commission of India', 'PRS Legislative Research', 'Supreme Court records'],
  },
  economy: {
    slug: 'rbi-inflation-growth-balancing-act',
    sectorId: 'economy',
    title: "RBI's balancing act: prices, growth, and the cost of money",
    summary:
      'Why interest rate decisions matter even if you never follow monetary policy.',
    simpleVersion:
      'When the RBI changes or holds interest rates, it is trying to keep prices stable without slowing the economy too much.',
    whyItMatters:
      'Rate decisions affect home loans, business expansion, savings returns, inflation, and job creation.',
    affected: 'Households with loans, savers, companies, banks, investors, and state finances.',
    next: 'Watch food prices, oil prices, monsoon signals, credit growth, and RBI commentary.',
    date: 'Apr 26, 2026',
    readTime: 7,
    editor: 'Context Desk',
    sections: [
      {
        heading: 'What happened',
        body: [
          "India's central bank is again in a familiar position: inflation must stay controlled, but borrowing cannot become so costly that investment and consumption weaken sharply.",
          'This is why rate decisions are rarely dramatic. Most of the signal is in the explanation: what the RBI says about food prices, global uncertainty, and domestic demand.',
        ],
      },
      {
        heading: 'How we got here',
        body: [
          'After years of global supply shocks, central banks became more cautious about declaring victory over inflation too early.',
          'India has an extra complication: food has a large weight in household budgets, so weather and crop prices can quickly disturb inflation numbers.',
        ],
      },
      {
        heading: 'What to watch next',
        body: [
          'The next phase depends on whether inflation becomes broad-based or stays limited to a few volatile items. That distinction decides how much pressure the RBI feels to act.',
        ],
      },
    ],
    timeline: [
      { date: '2016', text: 'India formally adopts flexible inflation targeting.' },
      { date: '2022', text: 'Global inflation pushes central banks into sharper rate cycles.' },
      { date: 'Now', text: 'Policy focus shifts to holding stability while protecting growth.' },
    ],
    keyTerms: [
      { term: 'Repo rate', meaning: 'The rate at which the RBI lends short-term money to banks.' },
      { term: 'Inflation targeting', meaning: 'A framework where the central bank aims to keep price rise within a set band.' },
    ],
    sources: ['Reserve Bank of India', 'Ministry of Statistics and Programme Implementation', 'Economic Survey'],
  },
  tech: {
    slug: 'india-semiconductor-ambition-explained',
    sectorId: 'tech',
    title: "India's semiconductor ambition, explained from the beginning",
    summary:
      'India wants to build chips at home. The harder question is what part of the chip chain it can realistically win first.',
    simpleVersion:
      'Semiconductors are tiny chips that power phones, cars, appliances, defense systems, and AI. India wants to reduce dependence on imports and become part of the global chip supply chain.',
    whyItMatters:
      'Chips are now economic infrastructure. Countries that can design, package, or manufacture them gain strategic leverage.',
    affected: 'Electronics makers, startups, auto companies, defense suppliers, workers, and state governments.',
    next: 'Watch whether India builds durable supplier ecosystems, skilled talent pipelines, and reliable utilities around fabs.',
    date: 'Apr 26, 2026',
    readTime: 9,
    editor: 'Context Desk',
    sections: [
      {
        heading: 'What happened',
        body: [
          'India has been pushing semiconductor investments through incentives, state-level competition, and partnerships with global firms.',
          'The headline is usually about a fab, which means a fabrication plant. But the chip industry is a chain: design, materials, machines, manufacturing, packaging, testing, and customers all have to work together.',
        ],
      },
      {
        heading: 'How we got here',
        body: [
          'For decades, India built strength in software and chip design services, while manufacturing stayed concentrated in countries with deep supplier networks and massive capital investment.',
          'After pandemic shortages and geopolitical tensions, many countries began treating chips as a strategic industry, not just a business sector.',
        ],
      },
      {
        heading: 'What to watch next',
        body: [
          'The realistic first win may not be the most advanced chip manufacturing. It may be packaging, testing, design-linked manufacturing, and reliable components for domestic electronics demand.',
        ],
      },
    ],
    timeline: [
      { date: '1980s', text: 'India begins building electronics and computing capability.' },
      { date: '2021', text: 'The semiconductor incentive push becomes a major policy priority.' },
      { date: 'Now', text: 'States compete to attract plants, suppliers, and skilled workers.' },
    ],
    keyTerms: [
      { term: 'Fab', meaning: 'A fabrication plant where semiconductor chips are manufactured.' },
      { term: 'Packaging', meaning: 'The process of protecting and connecting a chip so it can be used in devices.' },
    ],
    sources: ['Ministry of Electronics and IT', 'India Semiconductor Mission', 'Company filings'],
  },
}

function buildStory(sector: Sector, index: number): Story {
  const base = storyBlueprints[sector.id] ?? storyBlueprints.tech
  const image = imageBySector[sector.id] ?? imageBySector.tech

  if (storyBlueprints[sector.id] && index === 0) {
    return { ...base, imageUrl: image.url, imageAlt: image.alt }
  }

  const variants = [
    {
      title: `The India story to understand today in ${sector.name}`,
      summary: `A clear, beginner-friendly explainer on the most important development in ${sector.name.toLowerCase()}.`,
      date: 'Apr 26, 2026',
      readTime: 8,
    },
    {
      title: `The background behind this week's ${sector.label.toLowerCase()} headline`,
      summary: `The plain-English context behind a story that is easy to miss if you only read the headline.`,
      date: 'Apr 25, 2026',
      readTime: 7,
    },
    {
      title: `What changed in ${sector.name.toLowerCase()}, and why it matters`,
      summary: `A sector-wise explanation of the decision, the people affected, and the next signal to watch.`,
      date: 'Apr 24, 2026',
      readTime: 6,
    },
    {
      title: `The quiet trend shaping ${sector.name.toLowerCase()}`,
      summary: `Not every important story is loud. This one explains the slower change underneath the news cycle.`,
      date: 'Apr 23, 2026',
      readTime: 9,
    },
    {
      title: `The numbers behind India's ${sector.label.toLowerCase()} debate`,
      summary: `A simple data-led read on the claims, tradeoffs, and missing context in the debate.`,
      date: 'Apr 22, 2026',
      readTime: 7,
    },
  ]
  const variant = variants[index] ?? variants[0]

  return {
    ...base,
    slug: index === 0 && !storyBlueprints[sector.id] ? `${sector.id}-daily-context` : `${sector.id}-context-${index + 1}`,
    sectorId: sector.id,
    title: variant.title,
    summary: variant.summary,
    simpleVersion: `This sector often looks complicated because headlines begin in the middle. We start from the beginning and explain the main development in ${sector.name.toLowerCase()} without jargon.`,
    whyItMatters: sector.description,
    affected: "Citizens, policymakers, businesses, local communities, and readers tracking India's long-term direction.",
    next: 'Watch the next official decision, court hearing, policy note, market response, or public data release.',
    date: variant.date,
    readTime: variant.readTime,
    imageUrl: image.url,
    imageAlt: image.alt,
  }
}

const generatedStories = sectors.flatMap((sector) =>
  Array.from({ length: 5 }, (_, index) => buildStory(sector, index)),
)

export const stories: Story[] = [
  ...generatedStories.filter(
    (story, index, list) => list.findIndex((candidate) => candidate.slug === story.slug) === index,
  ),
  {
    ...buildStory(sectors[3], 3),
    slug: 'ai-healthcare-pilots-india-context',
    title: 'Why AI healthcare pilots need better Indian data',
    summary: 'AI tools can help doctors, but only if the data reflects the patients they serve.',
    date: 'Apr 25, 2026',
    readTime: 6,
  },
  {
    ...buildStory(sectors[3], 4),
    slug: 'upi-credit-next-layer',
    title: "UPI's next layer: why credit on rails changes the game",
    summary: 'UPI made payments easy. The next battle is whether credit can become just as seamless.',
    date: 'Apr 24, 2026',
    readTime: 7,
  },
  {
    ...buildStory(sectors[3], 5),
    slug: 'data-centres-power-demand-india',
    title: "The hidden power demand behind India's data centre boom",
    summary: 'More cloud, AI, and streaming means more buildings that quietly consume enormous power.',
    date: 'Apr 23, 2026',
    readTime: 8,
  },
]

export function getSector(id?: string) {
  return sectors.find((sector) => sector.id === id) ?? sectors[0]
}

export function getStoriesBySector(sectorId: string) {
  return stories.filter((story) => story.sectorId === sectorId)
}

export function getStory(slug: string) {
  return stories.find((story) => story.slug === slug)
}
