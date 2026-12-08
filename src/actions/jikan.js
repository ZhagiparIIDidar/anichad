import axios from 'axios'

export const jikan = axios.create({
  baseURL: import.meta.env.VITE_JIKAN_URL || 'https://api.tenrai.org/v1',
  timeout: 15000,
})

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'
const getClient = async () => (USE_MOCK ? (await import('./mock.js')).mockJikan : jikan)

export const toCard = (a) => ({
  mal_id: a.mal_id,
  title: a.title_english || a.title,
  image_url: a.images?.jpg?.image_url ?? null,
  score: a.score ?? null,
  year: a.year ?? null,
})

export async function fetchCatalog({ q = '', genre = null, page = 1 } = {}) {
  const query = q.trim()
  const useSearch = Boolean(query) || Boolean(genre)

  const params = { page, sfw: true }
  if (useSearch) {
    if (query) params.q = query
    if (genre) params.genres = genre
    params.order_by = 'score'
    params.sort = 'desc'
  }

  const res = await (await getClient()).get(useSearch ? '/anime' : '/top/anime', { params })
  return {
    items: res.data.data.map(toCard),
    pagination: res.data.pagination,
  }
}

export async function fetchGenres() {
  const res = await (await getClient()).get('/genres/anime')
  return res.data.data
}

export async function fetchAnimeById(id) {
  const res = await (await getClient()).get(`/anime/${id}`)
  return res.data.data
}
