import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

api.interceptors.request.use(async (config) => {
  const { useAuthStore } = await import('@/store/auth')
  const authStore = useAuthStore()
  const token = authStore.token || localStorage.getItem('token')

  if (token) {
    config.headers = config.headers ?? {}
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      const requestUrl = error.config?.url || ''
      const isLoginRequest = requestUrl.includes('/auth/login')

      if (!isLoginRequest) {
        const { useAuthStore } = await import('@/store/auth')
        const { default: router } = await import('@/router')
        const authStore = useAuthStore()

        authStore.logout()

        if (router.currentRoute.value.path !== '/login') {
          await router.push('/login')
        }
      }
    }

    return Promise.reject(error)
  },
)

export default api
