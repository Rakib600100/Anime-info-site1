import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'AnimeVerse — Anime Info & Reviews',
  description: 'Discover anime information, ratings, and reviews powered by AniList.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-bg text-gray-100 min-h-screen">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
        <footer className="text-center text-gray-500 text-sm py-8 border-t border-white/10 mt-12">
          Data provided by{' '}
          <a href="https://anilist.co" className="text-accent2 hover:underline" target="_blank" rel="noreferrer">
            AniList
          </a>
          . This site does not host or stream any video content.
        </footer>
      </body>
    </html>
  )
}
