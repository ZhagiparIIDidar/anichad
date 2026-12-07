<script setup>
import { computed, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import AnimeCard from '@/components/AnimeCard.vue'
import LoadingState from '@/components/LoadingState.vue'
import ErrorState from '@/components/ErrorState.vue'
import { useListsStore } from '@/store/lists'
import { useFetch, errorMessage } from '@/composables/useFetch'

const KIND = 'favorites'
const lists = useListsStore()
const items = computed(() => lists[KIND])

const { loading, error, execute } = useFetch(() => lists.load(KIND, { force: true }))
onMounted(execute)

async function remove(anime) {
  try {
    await lists.remove(KIND, anime.mal_id)
    message.success(`«${anime.title}» удалено`)
  } catch (err) {
    message.error(errorMessage(err))
  }
}
</script>

<template>
  <section>
    <h1 class="page-title">Избранное <span class="count" v-if="items.length">{{ items.length }}</span></h1>

    <LoadingState v-if="loading" />
    <ErrorState v-else-if="error" :message="error" @retry="execute" />
    <a-empty v-else-if="!items.length" description="В избранном пока пусто">
      <router-link to="/"><a-button type="primary">Перейти в каталог</a-button></router-link>
    </a-empty>

    <div v-else class="grid">
      <AnimeCard v-for="anime in items" :key="anime.mal_id" :anime="anime">
        <template #actions>
          <a-button block danger size="small" @click="remove(anime)">Удалить</a-button>
        </template>
      </AnimeCard>
    </div>
  </section>
</template>

<style scoped>
.count {
  font-size: 16px;
  color: var(--accent);
  vertical-align: middle;
}
</style>
