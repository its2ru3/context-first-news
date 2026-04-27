import Image from 'next/image'
import type { Story } from '@/lib/stories'

type StoryImageProps = {
  story: Story
  priority?: boolean
  className?: string
}

export function StoryImage({ story, priority = false, className = '' }: StoryImageProps) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-surface-container shadow-soft ${className}`}>
      <Image
        src={story.imageUrl}
        alt={story.imageAlt}
        fill
        priority={priority}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover transition duration-700 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
    </div>
  )
}
