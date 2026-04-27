import { pool } from '../src/db'

const sectors = [
  ['politics', 'Politics', 'Politics & Governance', 'Power, public administration, elections, Parliament, and government decisions.'],
  ['economy', 'Economy', 'Economy & Finance', 'Budgets, inflation, taxes, RBI, public finance, and the macro picture.'],
  ['business', 'Business', 'Business & Markets', 'Companies, markets, industries, trade, jobs, and corporate strategy.'],
  ['tech', 'Tech', 'Technology & Startups', "Digital policy, startups, AI, chips, platforms, and India's tech economy."],
  ['infra', 'Infra', 'Infrastructure & Urban Development', 'Transport, cities, roads, rail, ports, housing, and public works.'],
  ['law', 'Law', 'Law, Constitution & Courts', 'Courts, rights, constitutional questions, legal reform, and institutions.'],
  ['crime', 'Crime', 'Crime & Public Safety', 'Public safety, policing, investigations, cybercrime, and justice systems.'],
  ['world', 'World', 'Foreign Affairs & Geopolitics', "India's place in the world, diplomacy, trade blocs, and regional power."],
  ['defense', 'Defense', 'Defense & National Security', 'Military, borders, internal security, procurement, and strategy.'],
  ['climate', 'Climate', 'Environment, Climate & Energy', 'Climate change, power, pollution, conservation, and energy transition.'],
  ['society', 'Society', 'Health, Education & Society', 'Public health, education, social change, welfare, and everyday India.'],
  ['rural', 'Rural', 'Agriculture & Rural India', 'Farming, rural livelihoods, food systems, water, and village economies.'],
]

const imageBySector: Record<string, string> = {
  politics: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1400&q=80',
  economy: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1400&q=80',
  business: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80',
  tech: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80',
  infra: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=80',
  law: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1400&q=80',
  crime: 'https://images.unsplash.com/photo-1453873531674-2151bcd01707?auto=format&fit=crop&w=1400&q=80',
  world: 'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1400&q=80',
  defense: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1400&q=80',
  climate: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1400&q=80',
  society: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1400&q=80',
  rural: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80',
}

async function seedDatabase() {
  try {
    console.log('Seeding Context-First News...')

    await pool.query(`
      TRUNCATE TABLE
        related_stories,
        email_logs,
        user_subscriptions,
        user_preferences,
        story_context,
        stories,
        sectors,
        users
      RESTART IDENTITY CASCADE
    `)

    for (const [index, sector] of sectors.entries()) {
      await pool.query(
        `INSERT INTO sectors (id, label, name, description, sort_order)
         VALUES ($1, $2, $3, $4, $5)`,
        [...sector, index],
      )
    }

    for (const [index, sector] of sectors.entries()) {
      const [sectorId, label, name, description] = sector
      for (let storyIndex = 0; storyIndex < 5; storyIndex += 1) {
        const isLead = storyIndex === 0
        const title = isLead
          ? `The India story to understand today in ${name}`
          : `The background behind this week's ${label.toLowerCase()} headline`
        const slug = isLead ? `${sectorId}-daily-context` : `${sectorId}-context-${storyIndex + 1}`

        const storyResult = await pool.query(
          `INSERT INTO stories (
            sector_id, title, slug, summary, simple_version, why_it_matters,
            affected, next_steps, content, featured_image_url, featured_image_alt,
            published_at, editor_name, read_time_minutes, is_story_of_day, top_story_score
          )
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, NOW() - ($12::int * INTERVAL '1 day'), $13, $14, $15, $16)
          RETURNING id`,
          [
            sectorId,
            title,
            slug,
            `A clear, beginner-friendly explainer on ${name.toLowerCase()}.`,
            `This story starts from the beginning and explains ${name.toLowerCase()} without jargon.`,
            description,
            "Citizens, policymakers, businesses, local communities, and readers tracking India's long-term direction.",
            'Watch the next official decision, court hearing, policy note, market response, or public data release.',
            `## What happened\n\nA major development in ${name.toLowerCase()} needs context before opinion.\n\n## How we got here\n\nThe issue has built up over time through policy choices, institutions, incentives, and public pressure.\n\n## What to watch next\n\nThe next signal will show whether this becomes a one-day headline or a longer India story.`,
            imageBySector[sectorId],
            `Editorial image for ${name}`,
            storyIndex,
            'Context Desk',
            6 + ((index + storyIndex) % 4),
            isLead,
            100 - storyIndex,
          ],
        )

        const storyId = storyResult.rows[0].id
        await pool.query(
          `INSERT INTO story_context (story_id, context_type, title, content, display_order)
           VALUES
           ($1, 'timeline', 'The first signal', 'The issue enters public debate through a policy move, court hearing, market signal, or public data release.', 1),
           ($1, 'key_term', 'Primary sector', $2, 2),
           ($1, 'source', 'Suggested sources', 'Official releases, PRS, RBI, court records, ministry data, and credible reporting should be checked before publication.', 3)`,
          [storyId, name],
        )
      }
    }

    console.log('Seed completed')
  } catch (error) {
    console.error('Seeding failed:', error)
    process.exitCode = 1
  } finally {
    await pool.end()
  }
}

seedDatabase()
