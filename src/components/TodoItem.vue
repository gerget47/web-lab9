<script setup lang="ts">
import type { Todo } from '../domain/todo'

defineProps<{ task: Todo }>()
const emit = defineEmits<{
  toggle: []
  edit: []
  delete: []
  tag: [value: string]
}>()

function displayDate(value: string): string {
  const [date, time] = value.split('T')
  const [year, month, day] = date.split('-')
  return `${day}.${month}.${year} ${time}`
}
</script>

<template>
  <li class="task" :data-priority="task.priority">
    <div class="task__info">
      <label class="task__label">
        <input
          class="task__checkbox"
          type="checkbox"
          :checked="task.done"
          @change="emit('toggle')"
        />
        <span class="task__title" :class="{ 'line-through': task.done }">{{
          task.title
        }}</span>
      </label>
      <p class="task__dates">
        <span>Приоритет {{ task.priority }}</span>
        <span v-if="task.startDate"
          >Начало {{ displayDate(task.startDate) }}</span
        >
        <span v-if="task.dueDate">Дедлайн {{ displayDate(task.dueDate) }}</span>
        <span v-if="task.reminder"
          >Напоминание {{ displayDate(task.reminder) }}</span
        >
      </p>
      <div v-if="task.tags.length" class="task__tags">
        <button
          v-for="tag in task.tags"
          :key="tag"
          class="button tag"
          type="button"
          @click="emit('tag', tag)"
        >
          #{{ tag }}
        </button>
      </div>
    </div>
    <div class="task__actions">
      <button class="button" type="button" @click="emit('edit')">
        Редактировать
      </button>
      <button class="button" type="button" @click="emit('delete')">
        Делитнуть
      </button>
    </div>
  </li>
</template>
