<script setup>
const props = defineProps({
  anime: { type: Object, required: true },
})

const placeholder = '/placeholder.svg'
const onImgError = (e) => {
  e.target.src = placeholder
}
</script>

<template>
  <a-card hoverable class="anime-card" :body-style="{ padding: '12px' }">
    <template #cover>
      <router-link :to="`/anime/${props.anime.mal_id}`" class="anime-card__cover">
        <img
          :src="props.anime.image_url || placeholder"
          :alt="props.anime.title"
          loading="lazy"
          @error="onImgError"
        />
      </router-link>
    </template>

    <router-link :to="`/anime/${props.anime.mal_id}`" class="anime-card__title" :title="props.anime.title">
      {{ props.anime.title }}
    </router-link>

    <div v-if="props.anime.score || props.anime.year" class="anime-card__meta">
      <span v-if="props.anime.score" class="anime-card__score">★ {{ props.anime.score }}</span>
      <span v-if="props.anime.year">{{ props.anime.year }}</span>
    </div>

    <div v-if="$slots.actions" class="anime-card__actions">
      <slot name="actions" />
    </div>
  </a-card>
</template>

<style scoped>
.anime-card {
  height: 100%;
  display: flex;
  flex-direction: column;
}
.anime-card :deep(.ant-card-body) {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.anime-card__cover img {
  width: 100%;
  aspect-ratio: 225 / 320;
  object-fit: cover;
  display: block;
}
.anime-card__title {
  color: var(--dark);
  font-weight: 600;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.anime-card__meta {
  margin-top: 6px;
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--dark);
  opacity: 0.75;
}
.anime-card__score {
  color: var(--accent);
  font-weight: 600;
}
.anime-card__actions {
  margin-top: auto;
  padding-top: 10px;
}
</style>
