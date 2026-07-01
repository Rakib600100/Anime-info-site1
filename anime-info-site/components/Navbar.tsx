import Link from 'next/link'

export default function Navbar() {
  return (
    <header className="border-b border-white/10 sticky top-0 bg-bg/90 backdrop-blur z-10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Anime<span className="text-accent">Verse</span>
        </Link>
        <form action="/search" method="GET" className="flex-1 max-w-md">
          <input
            type="text"
            name="keyword"
            placeholder="Search anime..."
            maxLength={100}
            className="w-full bg-card border border-white/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent2"
          />
        </form>
      </div>
    </header>
  )
}
