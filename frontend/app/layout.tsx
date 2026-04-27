import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Context-First News',
  description: 'One contextual India story per sector per day.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
