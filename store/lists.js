import { defineStore } from 'pinia'
import { getList, addToList, removeFromList } from '@/actions/lists'

export const KINDS = ['favorites', 'watchlist']

export const useListsStore = defineStore('lists', {
  state: () => ({
    favorites: [],
    watchlist: [],
    loaded: { favorites: false, watchlist: false },
  }),

  getters: {
    has: (state) => (kind, malId) => state[kind].some((i) => i.mal_id === Number(malId)),
    count: (state) => (kind) => state[kind].length,
  },

  actions: {
    async load(kind, { force = false } = {}) {
      if (this.loaded[kind] && !force) return this[kind]
      this[kind] = await getList(kind)
      this.loaded[kind] = true
      return this[kind]
    },

    async add(kind, anime) {
      try {
        const item = await addToList(kind, anime)
        if (!this.has(kind, item.mal_id)) this[kind] = [item, ...this[kind]]
      } catch (err) {
        if (err?.response?.status === 409) return this.load(kind, { force: true })
        throw err
      }
    },

    async remove(kind, malId) {
      await removeFromList(kind, malId)
      this[kind] = this[kind].filter((i) => i.mal_id !== Number(malId))
    },

    async toggle(kind, anime) {
      return this.has(kind, anime.mal_id) ? this.remove(kind, anime.mal_id) : this.add(kind, anime)
    },

    reset() {
      this.favorites = []
      this.watchlist = []
      this.loaded = { favorites: false, watchlist: false }
    },
  },
})
