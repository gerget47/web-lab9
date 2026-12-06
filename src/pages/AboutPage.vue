<script setup lang="ts">
import { computed } from 'vue'
import { useTodoStore } from '../stores/todo'
import { useUserStore } from '../stores/user'

const todo = useTodoStore()
const user = useUserStore()
const done = computed(() => todo.ownTasks.filter((task) => task.done).length)
</script>

<template>
  <section class="panel about">
    <h1 class="page-title">О приложении</h1>
    <p>Список задач, который вырос из четвёртой лабораторной</p>
    <p>
      В шестой лабе появился Vue, в седьмой добавились аккаунты и сохранение
      задач
    </p>
    <p>Это учебный вход, используй пробный пароль</p>
    <dl v-if="user.currentUser" class="about__stats">
      <div>
        <dt>Всего задач</dt>
        <dd>{{ todo.ownTasks.length }}</dd>
      </div>
      <div>
        <dt>Готово</dt>
        <dd>{{ done }}</dd>
      </div>
      <div>
        <dt>Осталось</dt>
        <dd>{{ todo.ownTasks.length - done }}</dd>
      </div>
    </dl>
  </section>
</template>
