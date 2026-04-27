import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SectorNav } from '@/components/SectorNav'
import { StoryImage } from '@/components/StoryImage'
import { getSector, getStory, sectors, stories } from '@/lib/stories'

type StoryPageProps = {
  params: {
    slug: string
  }
}

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }))
}

export function generateMetadata({ params }: StoryPageProps) {
  const story = getStory(params.slug)
  return {
    title: story ? `${story.title} | Context-First News` : 'Story | Context-First News',
    description: story?.summary ?? 'Simple, contextual India news explainers.',
  }
}

export default function StoryPage({ params }: StoryPageProps) {
  const story = getStory(params.slug)
  if (!story) notFound()

  const sector = getSector(story.sectorId)

  return (
    <main className="min-h-screen bg-background pb-28 text-text-editorial">
      <header className="sticky top-0 z-40 border-b border-border-subtle bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-container-max items-center justify-between px-6">
          <Link href={`/?sector=${sector.id}`} className="font-serif text-2xl font-black uppercase text-primary">
            The Context
          </Link>
          <Link href={`/?sector=${sector.id}`} className="text-sm font-semibold text-on-surface-variant hover:text-primary">
            {sector.label}
          </Link>
        </div>
      </header>

      <article className="mx-auto grid max-w-container-max gap-8 px-5 py-8 md:px-6 lg:grid-cols-[240px_minmax(0,680px)_240px] lg:py-14">
        <aside className="hidden lg:block">
          <div className="morphic-panel sticky top-24 rounded-2xl p-5">
            <h2 className="font-serif text-2xl font-semibold">Timeline</h2>
            <ol className="mt-5 space-y-5 border-l border-outline-variant pl-5">
              {story.timeline.map((item) => (
                <li key={item.date} className="relative">
                  <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-primary bg-background" />
                  <p className="text-sm font-semibold text-text-muted">{item.date}</p>
                  <p className="mt-1 text-sm leading-6 text-on-surface-variant">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <div>
          <div className="mb-6 flex flex-wrap items-center gap-3 text-metadata text-text-muted">
            <span className="rounded-full border border-border-subtle bg-white/60 px-3 py-1 text-label-caps font-semibold uppercase tracking-wider text-primary">
              {sector.label}
            </span>
            <span>{story.date}</span>
            <span className="h-1 w-1 rounded-full bg-text-muted" />
            <span>{story.readTime} min read</span>
          </div>

          <h1 className="font-serif text-4xl font-semibold leading-tight text-primary md:text-6xl">{story.title}</h1>
          <p className="mt-6 text-xl leading-8 text-on-surface-variant">{story.simpleVersion}</p>

          <StoryImage story={story} priority className="mt-10 aspect-[4/3] md:aspect-[16/10]" />

          <section className="morphic-panel mt-10 rounded-2xl p-6">
            <p className="text-label-caps font-semibold uppercase tracking-wider text-text-muted">Why it matters</p>
            <p className="mt-3 font-serif text-2xl leading-snug text-primary">{story.whyItMatters}</p>
          </section>

          <div className="article-body mt-12 space-y-10">
            {story.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}

            <section>
              <h2>Who is affected</h2>
              <p>{story.affected}</p>
            </section>

            <section>
              <h2>What happens next</h2>
              <p>{story.next}</p>
            </section>
          </div>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:h-max">
          <div className="morphic-panel rounded-2xl p-5">
            <h2 className="font-serif text-2xl font-semibold">Key terms</h2>
            <div className="mt-5 space-y-4">
              {story.keyTerms.map((item) => (
                <div key={item.term}>
                  <p className="font-semibold text-primary">{item.term}</p>
                  <p className="mt-1 text-sm leading-6 text-on-surface-variant">{item.meaning}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-surface-container-low p-5">
            <h2 className="font-serif text-2xl font-semibold">Sources</h2>
            <ul className="mt-4 space-y-2 text-sm text-on-surface-variant">
              {story.sources.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
          </div>
        </aside>
      </article>

      <SectorNav sectors={sectors} activeSectorId={sector.id} />
    </main>
  )
}
