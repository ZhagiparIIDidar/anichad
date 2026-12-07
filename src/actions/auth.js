import { api } from '@/actions/api'

export async function register(data) {
  const res = await api.post('/auth/register', data)
  return res.data
}

export async function login(data) {
  const res = await api.post('/auth/login', data)
  return res.data
}

export async function fetchMe() {
  const res = await api.get('/auth/me')
  return res.data
}

export async function getUsers() {
  const res = await api.get('/users')
  return res.data
}

export function getAuthErrorMessage(error) {
  const status = error?.response?.status
  if (status === 401) return 'Invalid username or password'
  if (status === 409) return 'Username or email is already taken'

  const detail = error?.response?.data?.detail
  if (Array.isArray(detail)) {
    const messages = detail.map((item) => item?.msg).filter(Boolean)
    if (messages.length) return messages.join('; ')
  }
  if (typeof detail === 'string' && detail) return detail

  if (!error?.response) return 'Network error. Please check your connection.'
  return error?.message || 'Request failed'
}
