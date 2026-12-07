import * as apiModule from '@/actions/api'

const api = apiModule.api ?? apiModule.default
const USE_BACKEND = import.meta.env.VITE_USE_BACKEND === 'true'

const storageKey = (kind) => `anime-lists:${kind}`

function readLocal(kind) {
  try {
    return JSON.parse(localStorage.getItem(storageKey(kind))) ?? []
  } catch {
    return []
  }
}

function writeLocal(kind, items) {
  localStorage.setItem(storageKey(kind), JSON.stringify(items))
}

const pick = (anime) => ({
  mal_id: anime.mal_id,
  title: anime.title,
  image_url: anime.image_url ?? null,
})

export async function getList(kind) {
  if (USE_BACKEND) {
    const res = await api.get(`/lists/${kind}`)
    return res.data
  }
  return readLocal(kind)
}

export async function addToList(kind, anime) {
  const item = pick(anime)
  if (USE_BACKEND) {
    const res = await api.post(`/lists/${kind}`, item)
    return res.data
  }
  const items = readLocal(kind)
  if (!items.some((i) => i.mal_id === item.mal_id)) {
    writeLocal(kind, [item, ...items])
  }
  return item
}

export async function removeFromList(kind, malId) {
  if (USE_BACKEND) {
    await api.delete(`/lists/${kind}/${malId}`)
    return
  }
  writeLocal(
    kind,
    readLocal(kind).filter((i) => i.mal_id !== malId),
  )
}
