<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from './stores/user'
import { useTodoStore } from './stores/todo'
import ThemeToggle from './components/ThemeToggle.vue'

const router = useRouter()
const user = useUserStore()
const todo = useTodoStore()
const dark = ref(false)
const reminders = ref<{ id: string; title: string }[]>([])
let timer: ReturnType<typeof setInterval>

function checkReminders() {
  reminders.value.push(
    ...todo.reminders(new Date()).map(({ id, title }) => ({ id, title }))
  )
}

watch(
  () => user.currentUser?.id,
  () => {
    reminders.value = []
    checkReminders()
  },
  { immediate: true }
)

onMounted(() => {
  timer = setInterval(checkReminders, 1000)
})
onUnmounted(() => clearInterval(timer))

watch(
  dark,
  (value) => {
    document.documentElement.dataset.theme = value ? 'dark' : 'light'
  },
  { immediate: true }
)

function logout() {
  user.logout()
  router.replace('/login')
}
</script>

<template>
  <div class="app">
    <header class="app__header">
      <nav class="site-nav" aria-label="Страницы">
        <router-link v-if="user.currentUser" to="/todo">Мои задачи</router-link>
        <template v-else>
          <router-link to="/login">Вход</router-link>
          <router-link to="/register">Регистрация</router-link>
        </template>
        <router-link to="/about">О приложении</router-link>
      </nav>
      <div class="site-nav">
        <ThemeToggle v-model="dark" />
        <button
          v-if="user.currentUser"
          class="button"
          type="button"
          @click="logout"
        >
          Выйти
        </button>
      </div>
    </header>
    <main>
      <section
        v-if="reminders.length"
        class="reminders"
        aria-label="Напоминания"
      >
        <div role="status">
          <strong>Напоминания</strong>
          <ul>
            <li v-for="(reminder, index) in reminders" :key="index">
              {{ reminder.title }}
            </li>
          </ul>
        </div>
        <button class="button" type="button" @click="reminders = []">
          Скрыть
        </button>
      </section>
      <router-view />
    </main>
  </div>
</template>
