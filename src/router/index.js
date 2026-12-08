import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/store/auth'

const routes = [
  { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
  { path: '/anime/:id(\\d+)', name: 'anime', component: () => import('@/views/AnimeView.vue') },
  {
    path: '/favorites',
    name: 'favorites',
    component: () => import('@/views/FavoritesView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/watchlist',
    name: 'watchlist',
    component: () => import('@/views/WatchlistView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/ratings',
    name: 'ratings',
    component: () => import('@/views/RatingsView.vue'),
    meta: { requiresAuth: true },
  },
  { path: '/login', name: 'login', component: () => import('@/views/LoginView.vue'), meta: { guest: true } },
  { path: '/register', name: 'register', component: () => import('@/views/RegisterView.vue'), meta: { guest: true } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()

  if (auth.token && !auth.user) {
    try {
      await auth.fetchMe()
    } catch {
      // fetchMe() clears invalid token and user state via logout()
    }
  }

  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)
  const guestOnly = to.matched.some((record) => record.meta.guest)
  const allowedRoles = to.meta.roles

  if (requiresAuth && !auth.isAuth) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  if (guestOnly && auth.isAuth) {
    return { name: 'home' }
  }

  if (allowedRoles?.length) {
    if (!auth.isAuth) {
      return { name: 'login', query: { redirect: to.fullPath } }
    }
    if (!allowedRoles.includes(auth.role)) {
      return { name: 'home' }
    }
  }
})

export default router
