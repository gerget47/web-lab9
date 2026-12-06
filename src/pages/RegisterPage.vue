<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const user = useUserStore()
const router = useRouter()
const email = ref('')
const password = ref('')
const confirmation = ref('')
const error = ref('')
const pending = ref(false)

async function submit() {
  pending.value = true
  try {
    error.value = await user.register(
      email.value,
      password.value,
      confirmation.value
    )
    if (!error.value) await router.replace('/login')
  } catch {
    error.value = 'Не удалось зарегистрироваться'
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <section class="panel auth">
    <h1 class="page-title">Регистрация</h1>
    <form novalidate @submit.prevent="submit">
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
          autocomplete="new-password"
          required
        />
      </label>
      <label
        >Подтверждение пароля
        <input
          v-model="confirmation"
          class="field"
          type="password"
          autocomplete="new-password"
          required
        />
      </label>
      <p v-if="error" class="auth__error" role="alert">{{ error }}</p>
      <button class="button" type="submit" :disabled="pending">
        Зарегистрироваться
      </button>
    </form>
  </section>
</template>
