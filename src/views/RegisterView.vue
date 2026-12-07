<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { useAuthStore } from '@/store/auth'
import { getAuthErrorMessage } from '@/actions/auth'

const router = useRouter()
const auth = useAuthStore()

const form = reactive({
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
})

const loading = ref(false)
const serverError = ref('')

const rules = {
  username: [
    { required: true, message: 'Please enter a username', trigger: 'blur' },
    { min: 3, max: 50, message: 'Username must be 3 to 50 characters', trigger: 'blur' },
  ],
  email: [
    { required: true, message: 'Please enter an email', trigger: 'blur' },
    { type: 'email', message: 'Please enter a valid email address', trigger: 'blur' },
  ],
  password: [
    { required: true, message: 'Please enter a password', trigger: 'blur' },
    { min: 8, max: 72, message: 'Password must be 8 to 72 characters', trigger: 'blur' },
  ],
  confirmPassword: [
    {
      required: true,
      validator: async (_rule, value) => {
        if (!value) throw new Error('Please confirm your password')
        if (value !== form.password) throw new Error('Passwords do not match')
      },
      trigger: 'change',
    },
  ],
}

async function onSubmit() {
  loading.value = true
  serverError.value = ''

  try {
    await auth.register({
      username: form.username.trim(),
      email: form.email.trim(),
      password: form.password,
    })

    message.success('Registration successful. Please log in.')
    await router.push('/login')
  } catch (error) {
    serverError.value = getAuthErrorMessage(error)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="auth-page">
    <a-card class="auth-card" title="Регистрация">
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

        <a-form-item label="Email" name="email">
          <a-input
            v-model:value="form.email"
            placeholder="Введите email"
            autocomplete="email"
          />
        </a-form-item>

        <a-form-item label="Password" name="password">
          <a-input-password
            v-model:value="form.password"
            placeholder="Введите пароль"
            autocomplete="new-password"
          />
        </a-form-item>

        <a-form-item label="Confirm Password" name="confirmPassword">
          <a-input-password
            v-model:value="form.confirmPassword"
            placeholder="Повторите пароль"
            autocomplete="new-password"
          />
        </a-form-item>

        <a-form-item>
          <a-button type="primary" html-type="submit" :loading="loading" block>
            Зарегистрироваться
          </a-button>
        </a-form-item>
      </a-form>

      <div class="auth-footer">
        Уже есть аккаунт?
        <router-link to="/login">Войти</router-link>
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
