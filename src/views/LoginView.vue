<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth'
import { getAuthErrorMessage } from '@/actions/auth'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const form = reactive({
  username: '',
  password: '',
})

const loading = ref(false)
const serverError = ref('')

const rules = {
  username: [
    { required: true, message: 'Please enter your username', trigger: 'blur' },
    { min: 3, max: 50, message: 'Username must be 3 to 50 characters', trigger: 'blur' },
  ],
  password: [
    { required: true, message: 'Please enter your password', trigger: 'blur' },
    { min: 8, max: 72, message: 'Password must be 8 to 72 characters', trigger: 'blur' },
  ],
}

async function onSubmit() {
  loading.value = true
  serverError.value = ''

  try {
    await auth.login({
      username: form.username.trim(),
      password: form.password,
    })

    const redirect = route.query.redirect
    const target = typeof redirect === 'string' && redirect.startsWith('/') ? redirect : '/'
    await router.push(target)
  } catch (error) {
    serverError.value = getAuthErrorMessage(error)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="auth-page">
    <a-card class="auth-card" title="Вход">
      <a-alert
        v-if="serverError"
        :message="serverError"
        type="error"
        show-icon
        class="auth-alert"
      />

      <a-form :model="form" :rules="rules" layout="vertical" @finish="onSubmit">
        <a-form-item label="Username" name="username">
          <a-input
            v-model:value="form.username"
            placeholder="Введите имя пользователя"
            autocomplete="username"
          />
        </a-form-item>

        <a-form-item label="Password" name="password">
          <a-input-password
            v-model:value="form.password"
            placeholder="Введите пароль"
            autocomplete="current-password"
          />
        </a-form-item>

        <a-form-item>
          <a-button type="primary" html-type="submit" :loading="loading" block>
            Войти
          </a-button>
        </a-form-item>
      </a-form>

      <div class="auth-footer">
        Нет аккаунта?
        <router-link to="/register">Регистрация</router-link>
      </div>
    </a-card>
  </section>
</template>

<style scoped>
.auth-page {
  display: flex;
  justify-content: center;
  padding: 24px 0;
}

.auth-card {
  width: 100%;
  max-width: 420px;
}

.auth-alert {
  margin-bottom: 16px;
}

.auth-footer {
  text-align: center;
  margin-top: 8px;
}
</style>
