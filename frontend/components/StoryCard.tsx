import Link from 'next/link'
import type { Story } from '@/lib/stories'

type StoryCardProps = {
  story: Story
}

export function StoryCard({ story }: StoryCardProps) {
  return (
    <Link
      href={`/stories/${story.slug}`}
      className="group flex h-full flex-col justify-between rounded-xl border border-border-subtle bg-white/55 p-6 transition duration-200 hover:-translate-y-1 hover:border-outline-variant hover:bg-white/80 hover:shadow-soft focus:outline-none focus:ring-2 focus:ring-secondary"
    >
      <div>
        <div className="mb-4 flex items-center gap-3 text-metadata text-text-muted">
          <span>{story.date}</span>
          <span className="h-1 w-1 rounded-full bg-text-muted" />
          <span>{story.readTime} min read</span>
        </div>
        <h3 className="font-serif text-2xl font-semibold leading-tight text-primary transition group-hover:text-secondary">
          {story.title}
        </h3>
        <p className="mt-4 text-body-ui text-on-surface-variant">{story.summary}</p>
      </div>
      <span className="mt-8 text-sm font-semibold text-primary">Read context</span>
    </Link>
  )
}
