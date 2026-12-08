<script setup>
import { computed, reactive, watch } from 'vue'
import { useRoute } from 'vue-router'
import { message } from 'ant-design-vue'
import LoadingState from '@/components/LoadingState.vue'
import ErrorState from '@/components/ErrorState.vue'
import { useCatalogStore } from '@/store/catalog'
import { useListsStore } from '@/store/lists'
import { useAuthStore } from '@/store/auth'
import { useRatingsStore } from '@/store/ratings'
import { useFetch, errorMessage } from '@/composables/useFetch'
import { toCard } from '@/actions/jikan'

const route = useRoute()
const catalog = useCatalogStore()
const lists = useListsStore()
const auth = useAuthStore()
const ratings = useRatingsStore()

const { data: anime, loading, error, execute } = useFetch(() => catalog.loadAnime(route.params.id))

const poster = computed(
  () => anime.value?.images?.jpg?.large_image_url || anime.value?.images?.jpg?.image_url || '/placeholder.svg',
)
const trailer = computed(() => anime.value?.trailer?.embed_url ?? null)
const inFavorites = computed(() => anime.value && lists.has('favorites', anime.value.mal_id))
const inWatchlist = computed(() => anime.value && lists.has('watchlist', anime.value.mal_id))
const show = (v) => v ?? '—'
const myRating = computed(() => (anime.value ? ratings.get(anime.value.mal_id)?.rating ?? 0 : 0))

function rate(value) {
  if (!value) {
    ratings.remove(anime.value.mal_id)
    message.success('Оценка удалена')
    return
  }
  ratings.set(toCard(anime.value), value)
  message.success(`Ваша оценка: ${value}`)
}

watch(
  () => route.params.id,
  (id) => {
    if (id) execute()
  },
  { immediate: true },
)

watch(
  () => auth.isAuth,
  async (isAuth) => {
    if (!isAuth) return
    try {
      await Promise.all([lists.load('favorites'), lists.load('watchlist')])
    } catch (err) {
      message.error(errorMessage(err))
    }
  },
  { immediate: true },
)

const pending = reactive({ favorites: false, watchlist: false })
async function toggle(kind) {
  const label = kind === 'favorites' ? 'Избранное' : 'Watchlist'
  const wasIn = lists.has(kind, anime.value.mal_id)
  pending[kind] = true
  try {
    await lists.toggle(kind, toCard(anime.value))
    message.success(wasIn ? `Убрано из: ${label}` : `Добавлено в: ${label}`)
  } catch (err) {
    message.error(errorMessage(err))
  } finally {
    pending[kind] = false
  }
}
</script>

<template>
  <section>
    <router-link to="/" class="back">← Назад к каталогу</router-link>

    <LoadingState v-if="loading" />
    <ErrorState v-else-if="error" :message="error" @retry="execute" />

    <article v-else-if="anime" class="anime">
      <img :src="poster" :alt="anime.title" class="anime__poster" />

      <div class="anime__info">
        <h1 class="anime__title">{{ anime.title_english || anime.title }}</h1>
        <p v-if="anime.title_english && anime.title_english !== anime.title" class="anime__original">
          {{ anime.title }}
        </p>

        <div class="anime__score">
          <span class="anime__score-value">★ {{ show(anime.score) }}</span>
          <span class="anime__score-label">оценка MyAnimeList</span>
        </div>

        <a-descriptions :column="2" size="small" class="anime__facts">
          <a-descriptions-item label="Тип">{{ show(anime.type) }}</a-descriptions-item>
          <a-descriptions-item label="Эпизоды">{{ show(anime.episodes) }}</a-descriptions-item>
          <a-descriptions-item label="Статус">{{ show(anime.status) }}</a-descriptions-item>
          <a-descriptions-item label="Год">{{ show(anime.year) }}</a-descriptions-item>
        </a-descriptions>

        <div v-if="anime.genres?.length" class="anime__genres">
          <a-tag v-for="g in anime.genres" :key="g.mal_id" color="orange">
            <router-link :to="{ path: '/', query: { genre: g.mal_id } }">{{ g.name }}</router-link>
          </a-tag>
        </div>

        <div class="anime__actions">
          <template v-if="auth.isAuth">
            <a-button
              :type="inFavorites ? 'default' : 'primary'"
              :loading="pending.favorites"
              @click="toggle('favorites')"
            >
              {{ inFavorites ? '♥ В избранном' : '♡ В избранное' }}
            </a-button>
            <a-button :loading="pending.watchlist" @click="toggle('watchlist')">
              {{ inWatchlist ? '✓ В watchlist' : '+ В watchlist' }}
            </a-button>
          </template>
          <router-link v-else to="/login">
            <a-button type="primary">Войди, чтобы добавить в списки</a-button>
          </router-link>
        </div>

        <div v-if="auth.isAuth" class="anime__rating">
          <span>Моя оценка</span>
          <a-rate :value="myRating" :count="10" @change="rate" />
          <span v-if="myRating" class="anime__rating-value">{{ myRating }}/10</span>
        </div>

        <h2>Описание</h2>
        <p class="anime__synopsis">{{ anime.synopsis || 'Описание пока нет.' }}</p>
      </div>

      <div v-if="trailer" class="anime__trailer">
        <h2>Трейлер</h2>
        <iframe
          :src="trailer"
          title="Трейлер"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        />
      </div>
    </article>
  </section>
</template>

<style scoped>
.back {
  display: inline-block;
  margin-bottom: 16px;
}
.anime {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 32px;
  background: var(--surface);
  border-radius: 12px;
  padding: 24px;
}
.anime__poster {
  width: 100%;
  border-radius: 8px;
  object-fit: cover;
}
.anime__title {
  margin: 0;
  font-size: 28px;
  color: var(--dark);
}
.anime__original {
  margin: 4px 0 0;
  opacity: 0.6;
}
.anime__score {
  margin: 16px 0;
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.anime__score-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--accent);
}
.anime__score-label {
  opacity: 0.6;
  font-size: 13px;
}
.anime__genres {
  margin: 12px 0;
}
.anime__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 16px 0 24px;
}
.anime__rating {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}
.anime__rating-value {
  font-weight: 700;
  color: var(--accent);
}
.anime__synopsis {
  white-space: pre-line;
  line-height: 1.6;
}
.anime__trailer {
  grid-column: 1 / -1;
}
.anime__trailer iframe {
  width: 100%;
  aspect-ratio: 16 / 9;
  border: 0;
  border-radius: 8px;
}
@media (max-width: 760px) {
  .anime {
    grid-template-columns: 1fr;
  }
  .anime__poster {
    max-width: 280px;
  }
}
</style>
