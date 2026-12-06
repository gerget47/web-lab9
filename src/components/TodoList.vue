<script setup lang="ts">
import TodoItem from './TodoItem.vue'
import type { Todo } from '../domain/todo'

defineProps<{
  tasks: Todo[]
  searching: boolean
}>()

const emit = defineEmits<{
  toggle: [task: Todo]
  edit: [task: Todo]
  delete: [task: Todo]
  tag: [value: string]
}>()
</script>

<template>
  <ul v-if="tasks.length" class="tasks" aria-label="Задачи">
    <TodoItem
      v-for="task in tasks"
      :key="task.id"
      :task="task"
      @toggle="emit('toggle', task)"
      @edit="emit('edit', task)"
      @delete="emit('delete', task)"
      @tag="emit('tag', $event)"
    />
  </ul>
  <p v-else role="status">
    {{ searching ? 'Ничего не найдено' : 'Задач пока нет' }}
  </p>
</template>
