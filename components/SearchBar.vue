<script setup>
const model = defineModel({ type: String, default: '' })
</script>

<template>
  <a-input-search
    v-model:value="model"
    v-focus
    placeholder="Найти аниме: Naruto, Bebop..."
    allow-clear
    size="large"
    enter-button
  />
</template>
