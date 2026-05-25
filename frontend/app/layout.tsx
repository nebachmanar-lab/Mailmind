import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'MailMind | AI Email Intelligence System',
  description: 'Cinematic AI operating system for email triage, summary, priority scoring, and intelligent draft replies.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="thin-scrollbar">{children}</body>
    </html>
  )
}
