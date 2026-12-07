import { defineStore } from 'pinia'
import { fetchCatalog, fetchGenres, fetchAnimeById } from '@/actions/jikan'

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    pages: {},
    details: {},
    genres: [],
  }),

  getters: {
    genreOptions: (state) =>
      state.genres.map((g) => ({ value: g.mal_id, label: g.name })),
  },

  actions: {
    async loadPage({ q = '', genre = null, page = 1 }) {
      const key = JSON.stringify({ q: q.trim().toLowerCase(), genre, page })
      if (!this.pages[key]) {
        this.pages[key] = await fetchCatalog({ q, genre, page })
      }
      return this.pages[key]
    },

    async loadGenres() {
      if (!this.genres.length) {
        const genres = await fetchGenres()
        this.genres = [...genres].sort((a, b) => a.name.localeCompare(b.name))
      }
      return this.genres
    },

    async loadAnime(id) {
      if (!this.details[id]) {
        this.details[id] = await fetchAnimeById(id)
      }
      return this.details[id]
    },
  },
})
