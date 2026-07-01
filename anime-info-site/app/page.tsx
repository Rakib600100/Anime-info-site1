import { getTrendingAnime, getPopularAnime } from '@/lib/anilist'
import AnimeCard from '@/components/AnimeCard'

export const revalidate = 3600

export default async function HomePage() {
  const [trending, popular] = await Promise.all([getTrendingAnime(12), getPopularAnime(12)])

  return (
    <div className="space-y-12">
      <section>
        <h2 className="text-lg font-semibold mb-4">🔥 Trending Now</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {trending.map((a) => (
            <AnimeCard key={a.id} anime={a} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-4">⭐ All-Time Popular</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {popular.map((a) => (
            <AnimeCard key={a.id} anime={a} />
          ))}
        </div>
      </section>
    </div>
  )
}
