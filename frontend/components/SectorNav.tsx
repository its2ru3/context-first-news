'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import type { Sector } from '@/lib/stories'

type SectorNavProps = {
  sectors: Sector[]
  activeSectorId: string
}

export function SectorNav({ sectors, activeSectorId }: SectorNavProps) {
  const navRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return
      event.preventDefault()
      nav.scrollLeft += event.deltaY
    }

    nav.addEventListener('wheel', onWheel, { passive: false })
    return () => nav.removeEventListener('wheel', onWheel)
  }, [])

  useEffect(() => {
    const active = navRef.current?.querySelector('[aria-current="true"]')
    active?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [activeSectorId])

  return (
    <div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 pointer-events-none">
      <nav
        ref={navRef}
        aria-label="News sectors"
        className="no-scrollbar morphic-panel pointer-events-auto relative flex max-w-[min(92vw,760px)] snap-x items-center gap-1 overflow-x-auto rounded-full p-1.5 shadow-morphic"
      >
        {sectors.map((sector) => {
          const active = sector.id === activeSectorId
          return (
            <Link
              key={sector.id}
              href={`/?sector=${sector.id}`}
              aria-current={active}
              className={`snap-center whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-secondary ${
                active
                  ? 'bg-sector-active text-white shadow-sm'
                  : 'text-on-surface-variant hover:bg-white/70 hover:text-primary'
              }`}
            >
              {sector.label}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
