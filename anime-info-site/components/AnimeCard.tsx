import Image from 'next/image'
import Link from 'next/link'
import type { AnimeMedia } from '@/lib/anilist'

export default function AnimeCard({ anime }: { anime: AnimeMedia }) {
  const title = anime.title.english || anime.title.romaji
  return (
    <Link
      href={`/anime/${anime.id}`}
      className="group block bg-card rounded-xl overflow-hidden border border-white/5 hover:border-accent2/50 transition"
    >
      <div className="relative aspect-[2/3] w-full">
        <Image
          src={anime.coverImage.large}
          alt={title}
          fill
          sizes="(max-width: 768px) 50vw, 200px"
          className="object-cover group-hover:scale-105 transition duration-300"
        />
        {anime.averageScore && (
          <span className="absolute top-2 right-2 bg-black/70 text-xs font-semibold px-2 py-1 rounded-full">
            ★ {(anime.averageScore / 10).toFixed(1)}
          </span>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-sm font-medium line-clamp-2">{title}</h3>
        <p className="text-xs text-gray-400 mt-1">
          {anime.seasonYear || '—'} · {anime.episodes ? `${anime.episodes} eps` : 'Ongoing'}
        </p>
      </div>
    </Link>
  )
}
