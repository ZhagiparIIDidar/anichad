import { defineStore } from 'pinia'
import { readRatings, writeRatings } from '@/actions/ratings'

export const useRatingsStore = defineStore('ratings', {
  state: () => ({
    items: readRatings(),
  }),

  getters: {
    get: (state) => (malId) => state.items.find((i) => i.mal_id === Number(malId)) ?? null,
    average: (state) =>
      state.items.length ? state.items.reduce((sum, i) => sum + i.rating, 0) / state.items.length : 0,
  },

  actions: {
    set(anime, rating) {
      const item = {
        mal_id: anime.mal_id,
        title: anime.title,
        image_url: anime.image_url ?? null,
        mal_score: anime.score ?? null,
        rating,
      }
      this.items = [item, ...this.items.filter((i) => i.mal_id !== item.mal_id)]
      writeRatings(this.items)
    },

    remove(malId) {
      this.items = this.items.filter((i) => i.mal_id !== Number(malId))
      writeRatings(this.items)
    },
  },
})
