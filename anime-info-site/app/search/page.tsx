import { searchAnime } from '@/lib/anilist'
import AnimeCard from '@/components/AnimeCard'

export const revalidate = 0

function sanitizeKeyword(raw: string | undefined): string {
  if (!raw) return ''
  // Strip anything that isn't a safe search character; hard length cap.
  return raw.replace(/[^\p{L}\p{N}\s\-:!?']/gu, '').slice(0, 100).trim()
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: { keyword?: string }
}) {
  const keyword = sanitizeKeyword(searchParams.keyword)

  if (!keyword) {
    return (
      <div className="text-gray-400">
        <p>Type a search term in the box above to find anime.</p>
      </div>
    )
  }

  const results = await searchAnime(keyword)

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">
        Results for &quot;{keyword}&quot; ({results.length})
      </h2>
      {results.length === 0 ? (
        <p className="text-gray-400">No anime found. Try a different search term.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {results.map((a) => (
            <AnimeCard key={a.id} anime={a} />
          ))}
        </div>
      )}
    </div>
  )
}
