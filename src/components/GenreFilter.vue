<script setup>
import { computed, onMounted } from 'vue'
import { useCatalogStore } from '@/store/catalog'
import { useFetch } from '@/composables/useFetch'

const model = defineModel({ type: Number, default: null })

const catalog = useCatalogStore()
const options = computed(() => catalog.genreOptions)
const { loading, error, execute } = useFetch(() => catalog.loadGenres())

onMounted(execute)

const filterOption = (input, option) =>
  option.label.toLowerCase().includes(input.toLowerCase())
</script>

<template>
  <a-select
    v-model:value="model"
    :options="options"
    :loading="loading"
    :placeholder="error ? 'Жанры не загрузились' : 'Все жанры'"
    :status="error ? 'error' : undefined"
    show-search
    allow-clear
    size="large"
    :filter-option="filterOption"
    class="genre-filter"
    @dropdown-visible-change="(open) => open && error && execute()"
  />
</template>

<style scoped>
.genre-filter {
  width: 100%;
}
</style>
