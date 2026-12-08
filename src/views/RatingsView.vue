<script setup>
import { computed } from 'vue'
import { message } from 'ant-design-vue'
import { useRatingsStore } from '@/store/ratings'

const ratings = useRatingsStore()
const items = computed(() => ratings.items)
const average = computed(() => ratings.average.toFixed(1))

const columns = [
  { title: 'Постер', key: 'poster', width: 90 },
  { title: 'Название', key: 'title' },
  {
    title: 'Моя оценка',
    key: 'rating',
    dataIndex: 'rating',
    sorter: (a, b) => a.rating - b.rating,
    defaultSortOrder: 'descend',
    width: 130,
  },
  {
    title: 'MAL',
    key: 'mal_score',
    dataIndex: 'mal_score',
    sorter: (a, b) => (a.mal_score ?? 0) - (b.mal_score ?? 0),
    width: 100,
  },
  { title: '', key: 'actions', width: 110 },
]

function remove(item) {
  ratings.remove(item.mal_id)
  message.success(`«${item.title}» удалено`)
}
</script>

<template>
  <section>
    <h1 class="page-title">Мои оценки</h1>

    <a-empty v-if="!items.length" description="Вы пока ничего не оценили">
      <router-link to="/"><a-button type="primary">Перейти в каталог</a-button></router-link>
    </a-empty>

    <template v-else>
      <a-row :gutter="16" class="stats">
        <a-col :span="12">
          <a-card><a-statistic title="Оценено аниме" :value="items.length" /></a-card>
        </a-col>
        <a-col :span="12">
          <a-card><a-statistic title="Средняя оценка" :value="average" suffix="/ 10" /></a-card>
        </a-col>
      </a-row>

      <a-table
        :columns="columns"
        :data-source="items"
        row-key="mal_id"
        :pagination="{ pageSize: 10, hideOnSinglePage: true }"
        :scroll="{ x: 560 }"
      >
        <template #bodyCell="{ column, record }">
          <img
            v-if="column.key === 'poster'"
            :src="record.image_url || '/placeholder.svg'"
            :alt="record.title"
            class="poster"
          />
          <router-link v-else-if="column.key === 'title'" :to="`/anime/${record.mal_id}`">
            {{ record.title }}
          </router-link>
          <span v-else-if="column.key === 'rating'" class="rating">★ {{ record.rating }}</span>
          <span v-else-if="column.key === 'mal_score'">{{ record.mal_score ?? '—' }}</span>
          <a-button v-else-if="column.key === 'actions'" danger size="small" @click="remove(record)">
            Удалить
          </a-button>
        </template>
      </a-table>
    </template>
  </section>
</template>

<style scoped>
.stats {
  margin-bottom: 24px;
}
.poster {
  width: 48px;
  aspect-ratio: 225 / 320;
  object-fit: cover;
  border-radius: 4px;
  display: block;
}
.rating {
  font-weight: 700;
  color: var(--accent);
}
</style>
