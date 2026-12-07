import { ref, shallowRef } from 'vue'

export function errorMessage(err) {
  const status = err?.response?.status
  if (status === 429) return 'Слишком много запросов к Jikan. Подожди пару секунд и нажми «Повторить».'
  if (status === 404) return 'Ничего не найдено по этому адресу.'
  if (status === 409) return 'Это аниме уже есть в списке.'
  const detail = err?.response?.data?.detail
  if (typeof detail === 'string') return detail
  if (!err?.response) return 'Нет соединения с сервером. Проверь интернет.'
  return err?.message || 'Что-то пошло не так.'
}

export function useFetch(fn, { immediate = false, initial = null } = {}) {
  const data = shallowRef(initial)
  const loading = ref(false)
  const error = ref(null)
  let lastCall = 0

  async function execute(...args) {
    const callId = ++lastCall
    loading.value = true
    error.value = null
    try {
      const result = await fn(...args)
      if (callId === lastCall) data.value = result
      return result
    } catch (err) {
      if (callId === lastCall) error.value = errorMessage(err)
      return null
    } finally {
      if (callId === lastCall) loading.value = false
    }
  }

  if (immediate) execute()

  return { data, loading, error, execute }
}
