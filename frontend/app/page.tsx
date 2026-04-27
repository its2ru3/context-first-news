import Link from 'next/link'
import { SectorNav } from '@/components/SectorNav'
import { StoryCard } from '@/components/StoryCard'
import { StoryImage } from '@/components/StoryImage'
import { getSector, getStoriesBySector, sectors } from '@/lib/stories'

type HomeProps = {
  searchParams?: {
    sector?: string
  }
}

export default function Home({ searchParams }: HomeProps) {
  const activeSector = getSector(searchParams?.sector)
  const sectorStories = getStoriesBySector(activeSector.id)
  const [storyOfTheDay, ...pastStories] = sectorStories
  const featureStories = [storyOfTheDay, ...pastStories].slice(0, 3)
  const topStories = sectorStories.slice(3)

  return (
    <main className="min-h-screen bg-background pb-28 text-text-editorial md:pb-32">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border-subtle bg-white/75 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-container-max items-center justify-between px-3 md:h-16 md:px-6">
          <Link href="/" className="font-serif text-xl font-black uppercase text-primary md:text-2xl">
            The Context
          </Link>
          <p className="hidden text-sm text-on-surface-variant md:block">
            One India story per sector, explained from the beginning.
          </p>
        </div>
      </header>

      <section className="mx-auto flex max-w-container-max flex-col gap-8 px-3 pt-[4.5rem] md:gap-16 md:px-6 md:pt-24">
        <div className="border-b border-border-subtle pb-4 md:pb-6">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted md:text-label-caps">
            Active sector
          </p>
          <h1 className="mt-1 truncate font-serif text-2xl font-semibold leading-tight text-primary md:mt-2 md:text-6xl">
            {activeSector.name}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-on-surface-variant md:mt-4 md:text-lg md:leading-8">
            {activeSector.description}
          </p>
        </div>

        {featureStories.map((story, index) => (
          <article
            key={story.slug}
            className={`group grid min-h-[calc(100vh-5.5rem)] items-start gap-4 py-4 md:min-h-[calc(100vh-7rem)] md:items-center md:gap-10 md:py-8 md:grid-cols-2 md:gap-14 ${
              index % 2 === 1 ? 'md:[&>div:nth-child(2)]:order-1 md:[&>div:nth-child(1)]:order-2' : ''
            }`}
          >
            <StoryImage
              story={story}
              priority={index === 0}
              className="order-1 aspect-square min-h-[180px] md:order-2 md:aspect-[4/3] md:min-h-[360px] md:aspect-auto md:h-[min(72vh,720px)]"
            />

            <div className="order-2 md:order-1">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px] text-text-muted md:mb-6 md:gap-3 md:text-metadata">
                <span className="rounded-full border border-border-subtle bg-white/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary md:px-3 md:text-label-caps">
                  {index === 0 ? 'Story of the day' : activeSector.label}
                </span>
                <span>{story.date}</span>
                <span className="h-1 w-1 rounded-full bg-text-muted" />
                <span>{story.readTime} min read</span>
              </div>
              <h2 className="font-serif text-2xl font-semibold leading-tight text-primary md:text-6xl">
                {story.title}
              </h2>
              <p className="mt-3 max-w-reading-column text-sm leading-6 text-on-surface-variant md:mt-6 md:text-xl md:leading-8">
                {story.simpleVersion}
              </p>
              <div className="morphic-panel mt-4 hidden rounded-2xl p-6 shadow-soft md:mt-7 md:block">
                <p className="text-label-caps font-semibold uppercase tracking-wider text-text-muted">Why it matters</p>
                <p className="mt-2 text-body-ui leading-7 text-on-surface-variant">{story.whyItMatters}</p>
              </div>
              <Link
                href={`/stories/${story.slug}`}
                className="mt-4 inline-flex rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-secondary md:mt-8 md:px-6 md:py-3 md:text-sm"
              >
                Read full context
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="mx-auto mt-8 max-w-container-max border-t border-border-subtle px-3 py-10 md:mt-10 md:px-6 md:py-14">
        <div className="mb-6 flex flex-col justify-between gap-2 md:mb-8 md:gap-3 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted md:text-label-caps">
              Top stories
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-primary md:text-4xl">
              More from {activeSector.label}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-on-surface-variant">
            Only stories from the selected sector appear here. Switch sectors from the bottom bar.
          </p>
        </div>

        <div className="grid gap-4 md:gap-5 md:grid-cols-3">
          {(topStories.length ? topStories : pastStories).slice(0, 6).map((story) => (
            <StoryCard key={story.slug} story={story} />
          ))}
        </div>
      </section>

      <SectorNav sectors={sectors} activeSectorId={activeSector.id} />
    </main>
  )
}
