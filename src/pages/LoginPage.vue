<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const user = useUserStore()
const router = useRouter()
const email = ref('')
const password = ref('')
const error = ref('')
const pending = ref(false)

async function submit() {
  pending.value = true
  try {
    error.value = await user.login(email.value, password.value)
    if (!error.value) await router.replace('/todo')
  } catch {
    error.value = 'Не удалось войти'
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <section class="panel auth">
    <h1 class="page-title">Вход</h1>
    <form @submit.prevent="submit">
      <label
        >Email
        <input
          v-model="email"
          class="field"
          type="email"
          autocomplete="username"
          required
        />
      </label>
      <label
        >Пароль
        <input
          v-model="password"
          class="field"
          type="password"
          autocomplete="current-password"
          required
        />
      </label>
      <p v-if="error" class="auth__error" role="alert">{{ error }}</p>
      <button class="button" type="submit" :disabled="pending">Войти</button>
    </form>
  </section>
</template>
