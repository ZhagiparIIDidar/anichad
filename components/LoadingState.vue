<script setup>
defineProps({
  text: { type: String, default: 'Загрузка...' },
})
</script>

<template>
  <div class="loading-state">
    <a-spin size="large" :tip="text" />
  </div>
</template>

<style scoped>
.loading-state {
  display: flex;
  justify-content: center;
  padding: 64px 0;
}
</style>
