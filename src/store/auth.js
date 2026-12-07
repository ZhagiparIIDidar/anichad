import { defineStore } from 'pinia'
import {
  login as loginRequest,
  register as registerRequest,
  fetchMe as fetchMeRequest,
} from '@/actions/auth'

const TOKEN_KEY = 'token'
let pendingFetchMe = null

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem(TOKEN_KEY) || null,
    user: null,
  }),

  getters: {
    isAuth: (state) => Boolean(state.token),
    role: (state) => state.user?.role ?? null,
  },

  actions: {
    async login(data) {
      const response = await loginRequest(data)
      this.token = response.access_token
      localStorage.setItem(TOKEN_KEY, response.access_token)
      await this.fetchMe()
      return this.user
    },

    async register(data) {
      return await registerRequest(data)
    },

    async fetchMe() {
      if (!this.token) return null
      if (pendingFetchMe) return pendingFetchMe

      pendingFetchMe = (async () => {
        try {
          const user = await fetchMeRequest()
          this.user = {
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role,
          }
          return this.user
        } catch (error) {
          this.logout()
          throw error
        } finally {
          pendingFetchMe = null
        }
      })()

      return pendingFetchMe
    },

    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem(TOKEN_KEY)
    },
  },
})
