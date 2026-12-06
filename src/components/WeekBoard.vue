<script setup lang="ts">
import { ref } from 'vue'
import type { Todo } from '../domain/todo'

defineProps<{ days: { key: string; label: string; tasks: Todo[] }[] }>()
const emit = defineEmits<{
  move: [id: string, from: string, to: string]
  edit: [task: Todo]
}>()
const dragging = ref<{ id: string; day: string } | null>(null)

function dragTask(event: DragEvent, task: Todo, day: string) {
  dragging.value = { id: task.id, day }
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', task.id)
  }
}

function dropTask(day: string) {
  const task = dragging.value
  dragging.value = null
  if (task && task.day !== day) emit('move', task.id, task.day, day)
}
</script>

<template>
  <div class="week-scroll">
    <table class="week">
      <caption>
        Перетаскивай задачи между днями, чтобы менять даты
      </caption>
      <thead>
        <tr>
          <th v-for="day in days" :key="day.key" scope="col">
            {{ day.label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td
            v-for="day in days"
            :key="day.key"
            @dragover.prevent
            @drop.prevent="dropTask(day.key)"
          >
            <ul v-if="day.tasks.length">
              <li v-for="task in day.tasks" :key="task.id">
                <button
                  class="button week__task"
                  :data-priority="task.priority"
                  type="button"
                  draggable="true"
                  @dragstart="dragTask($event, task, day.key)"
                  @dragend="dragging = null"
                  @click="emit('edit', task)"
                >
                  {{ task.title }}
                </button>
              </li>
            </ul>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
