const KEY = 'anime-ratings'

export function readRatings() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? []
  } catch {
    return []
  }
}

export function writeRatings(items) {
  localStorage.setItem(KEY, JSON.stringify(items))
}
