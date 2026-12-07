<script setup>
defineProps({
  message: { type: String, default: 'Не удалось загрузить данные.' },
})
const emit = defineEmits(['retry'])
</script>

<template>
  <div class="error-state">
    <a-alert type="error" show-icon message="Ошибка" :description="message">
      <template #action>
        <a-button type="primary" size="small" @click="emit('retry')">Повторить</a-button>
      </template>
    </a-alert>
  </div>
</template>

<style scoped>
.error-state {
  max-width: 640px;
  margin: 32px auto;
}
</style>
