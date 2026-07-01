const ANILIST_URL = 'https://graphql.anilist.co'

export type AnimeMedia = {
  id: number
  title: { romaji: string; english: string | null; native: string }
  description: string | null
  coverImage: { large: string; color: string | null }
  bannerImage: string | null
  averageScore: number | null
  episodes: number | null
  status: string | null
  genres: string[]
  season: string | null
  seasonYear: number | null
  studios: { nodes: { name: string }[] }
}

async function anilistFetch(query: string, variables: Record<string, unknown>) {
  const res = await fetch(ANILIST_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error('AniList API request failed')
  const json = await res.json()
  return json.data
}

const MEDIA_FIELDS = `
  id
  title { romaji english native }
  description(asHtml: false)
  coverImage { large color }
  bannerImage
  averageScore
  episodes
  status
  genres
  season
  seasonYear
  studios(isMain: true) { nodes { name } }
`

export async function getTrendingAnime(perPage = 12): Promise<AnimeMedia[]> {
  const query = `
    query ($perPage: Int) {
      Page(page: 1, perPage: $perPage) {
        media(sort: TRENDING_DESC, type: ANIME) { ${MEDIA_FIELDS} }
      }
    }
  `
  const data = await anilistFetch(query, { perPage })
  return data.Page.media
}

export async function getPopularAnime(perPage = 12): Promise<AnimeMedia[]> {
  const query = `
    query ($perPage: Int) {
      Page(page: 1, perPage: $perPage) {
        media(sort: POPULARITY_DESC, type: ANIME) { ${MEDIA_FIELDS} }
      }
    }
  `
  const data = await anilistFetch(query, { perPage })
  return data.Page.media
}

export async function searchAnime(keyword: string, perPage = 20): Promise<AnimeMedia[]> {
  const query = `
    query ($search: String, $perPage: Int) {
      Page(page: 1, perPage: $perPage) {
        media(search: $search, type: ANIME) { ${MEDIA_FIELDS} }
      }
    }
  `
  const data = await anilistFetch(query, { search: keyword, perPage })
  return data.Page.media
}

export async function getAnimeById(id: number): Promise<AnimeMedia | null> {
  const query = `
    query ($id: Int) {
      Media(id: $id, type: ANIME) { ${MEDIA_FIELDS} }
    }
  `
  const data = await anilistFetch(query, { id })
  return data.Media
}
