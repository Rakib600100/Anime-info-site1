import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getAnimeById } from '@/lib/anilist'

export const revalidate = 3600

export default async function AnimeDetailPage({ params }: { params: { id: string } }) {
  const id = Number(params.id)
  if (!Number.isInteger(id) || id <= 0) notFound()

  const anime = await getAnimeById(id)
  if (!anime) notFound()

  const title = anime.title.english || anime.title.romaji

  return (
    <article>
      {anime.bannerImage && (
        <div className="relative w-full h-48 sm:h-64 rounded-xl overflow-hidden mb-6">
          <Image src={anime.bannerImage} alt={title} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-6">
        <div className="relative w-40 h-60 shrink-0 rounded-lg overflow-hidden mx-auto sm:mx-0">
          <Image src={anime.coverImage.large} alt={title} fill className="object-cover" />
        </div>

        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-1">{title}</h1>
          <p className="text-gray-400 text-sm mb-4">{anime.title.native}</p>

          <div className="flex flex-wrap gap-2 mb-4">
            {anime.genres.map((g) => (
              <span key={g} className="bg-card border border-white/10 text-xs px-3 py-1 rounded-full">
                {g}
              </span>
            ))}
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm mb-6">
            <div>
              <dt className="text-gray-500">Score</dt>
              <dd className="font-medium">{anime.averageScore ? `${anime.averageScore}/100` : 'N/A'}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Episodes</dt>
              <dd className="font-medium">{anime.episodes ?? 'Ongoing'}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Status</dt>
              <dd className="font-medium">{anime.status ?? 'Unknown'}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Studio</dt>
              <dd className="font-medium">{anime.studios.nodes[0]?.name ?? 'Unknown'}</dd>
            </div>
          </dl>

          {anime.description && (
            <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
              {anime.description.replace(/<br\s*\/?>/gi, ' ')}
            </p>
          )}
        </div>
      </div>
    </article>
  )
}
