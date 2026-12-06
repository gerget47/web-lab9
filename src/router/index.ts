import { createRouter, createWebHashHistory } from 'vue-router'
import { useUserStore } from '../stores/user'
import LoginPage from '../pages/LoginPage.vue'
import RegisterPage from '../pages/RegisterPage.vue'
import TodoPage from '../pages/TodoPage.vue'
import AboutPage from '../pages/AboutPage.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: '/todo' },
    { path: '/login', component: LoginPage, meta: { guest: true } },
    { path: '/register', component: RegisterPage, meta: { guest: true } },
    { path: '/todo', component: TodoPage, meta: { requiresAuth: true } },
    { path: '/about', component: AboutPage }
  ]
})

router.beforeEach((to) => {
  const user = useUserStore()
  if (to.meta.requiresAuth && !user.currentUser) return '/login'
  if (to.meta.guest && user.currentUser) return '/todo'
})

export default router
