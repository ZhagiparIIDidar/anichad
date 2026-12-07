<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AnimeCard from '@/components/AnimeCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import GenreFilter from '@/components/GenreFilter.vue'
import LoadingState from '@/components/LoadingState.vue'
import ErrorState from '@/components/ErrorState.vue'
import { useCatalogStore } from '@/store/catalog'
import { useFetch } from '@/composables/useFetch'
import { useDebounce } from '@/composables/useDebounce'

const route = useRoute()
const router = useRouter()
const catalog = useCatalogStore()

const search = ref(route.query.q ?? '')
const genre = ref(route.query.genre ? Number(route.query.genre) : null)
const page = ref(Number(route.query.page) || 1)
const debouncedSearch = useDebounce(search, 450)

const { data, loading, error, execute } = useFetch(() =>
  catalog.loadPage({ q: debouncedSearch.value, genre: genre.value, page: page.value }),
)

const items = computed(() => data.value?.items ?? [])
const pagination = computed(() => data.value?.pagination ?? null)
const total = computed(() => {
  const p = pagination.value
  if (!p) return 0
  return Math.min(p.items.total, p.last_visible_page * p.items.per_page)
})
const pageSize = computed(() => pagination.value?.items.per_page ?? 25)
const isFiltered = computed(() => Boolean(debouncedSearch.value.trim() || genre.value))
const heading = computed(() => (isFiltered.value ? 'Результаты поиска' : 'Топ аниме'))

function syncQuery() {
  const query = {}
  if (debouncedSearch.value.trim()) query.q = debouncedSearch.value.trim()
  if (genre.value) query.genre = genre.value
  if (page.value > 1) query.page = page.value
  router.replace({ query })
}

function load() {
  syncQuery()
  execute()
}

watch([debouncedSearch, genre], () => {
  if (page.value !== 1) page.value = 1
  else load()
})

watch(page, () => {
  load()
  window.scrollTo({ top: 0, behavior: 'smooth' })
})

watch(
  () => route.query,
  (query) => {
    const q = query.q ?? ''
    const g = query.genre ? Number(query.genre) : null
    const p = Number(query.page) || 1
    if (q === debouncedSearch.value.trim() && g === genre.value && p === page.value) return
    search.value = q
    debouncedSearch.value = q
    genre.value = g
    page.value = p
  },
)

onMounted(load)
</script>

<template>
  <section>
    <div class="filters">
      <SearchBar v-model="search" class="filters__search" />
      <GenreFilter v-model="genre" class="filters__genre" />
    </div>

    <h1 class="page-title">{{ heading }}</h1>

    <LoadingState v-if="loading" />
    <ErrorState v-else-if="error" :message="error" @retry="execute" />
    <a-empty v-else-if="!items.length" description="Ничего не найдено" class="empty" />

    <template v-else>
      <div class="grid">
        <AnimeCard v-for="anime in items" :key="anime.mal_id" :anime="anime" />
      </div>

      <a-pagination
        v-if="total > pageSize"
        v-model:current="page"
        :total="total"
        :page-size="pageSize"
        :show-size-changer="false"
        class="pagination"
      />
    </template>
  </section>
</template>

<style scoped>
.filters {
  display: grid;
  grid-template-columns: 1fr 260px;
  gap: 12px;
  margin-bottom: 24px;
}
.pagination {
  margin-top: 32px;
  text-align: center;
}
.empty {
  padding: 48px 0;
}
@media (max-width: 640px) {
  .filters {
    grid-template-columns: 1fr;
  }
}
</style>
