<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth'
import { useListsStore } from '@/store/lists'

const router = useRouter()
const auth = useAuthStore()
const lists = useListsStore()

const theme = {
  token: {
    colorPrimary: '#FF7A00',
    colorLink: '#FF7A00',
    borderRadius: 8,
  },
}

const username = computed(() => auth.user?.username ?? '')

function logout() {
  auth.logout?.()
  lists.reset()
  router.push('/')
}
</script>

<template>
  <a-config-provider :theme="theme">
    <div class="layout">
      <header class="header">
        <div class="container header__inner">
          <router-link to="/" class="logo">Anime<span>Hub</span></router-link>

          <nav class="nav">
            <router-link to="/" class="nav__link" exact-active-class="nav__link--active">Каталог</router-link>
            <template v-if="auth.isAuth">
              <router-link to="/favorites" class="nav__link" active-class="nav__link--active">Избранное</router-link>
              <router-link to="/watchlist" class="nav__link" active-class="nav__link--active">Watchlist</router-link>
              <router-link to="/ratings" class="nav__link" active-class="nav__link--active">Мои оценки</router-link>
            </template>
          </nav>

          <div class="user">
            <template v-if="auth.isAuth">
              <span class="user__name">{{ username }}</span>
              <a-button size="small" ghost @click="logout">Выйти</a-button>
            </template>
            <template v-else>
              <router-link to="/login" class="nav__link" active-class="nav__link--active">Вход</router-link>
              <router-link to="/register"><a-button type="primary" size="small">Регистрация</a-button></router-link>
            </template>
          </div>
        </div>
      </header>

      <main class="container main">
        <router-view :key="$route.path" />
      </main>

      <footer class="footer">
        <div class="container">AnimeHub · данные из Jikan API (MyAnimeList)</div>
      </footer>
    </div>
  </a-config-provider>
</template>
