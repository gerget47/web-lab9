<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import type { Todo, TodoFields } from '../domain/todo'

const props = defineProps<{ task: Todo | null; error: string }>()
const emit = defineEmits<{ save: [fields: TodoFields]; close: [] }>()
const fields = reactive<TodoFields>({
  title: props.task?.title ?? '',
  priority: props.task?.priority ?? 1,
  startDate: props.task?.startDate ?? '',
  dueDate: props.task?.dueDate ?? '',
  tags: [],
  reminder: props.task?.reminder ?? ''
})
const tags = ref(props.task?.tags.join(', ') ?? '')
const dialog = ref<HTMLDialogElement | null>(null)

onMounted(() => dialog.value?.showModal())

function submit() {
  emit('save', { ...fields, tags: tags.value.split(',') })
}
</script>

<template>
  <dialog
    ref="dialog"
    class="dialog"
    aria-labelledby="dialog-title"
    @cancel.prevent="emit('close')"
  >
    <form novalidate @submit.prevent="submit">
      <h2 id="dialog-title" class="dialog__title">
        {{ task ? 'Редактировать задачу' : 'Новая задача' }}
      </h2>
      <label
        >Название задачи
        <input
          v-model="fields.title"
          class="field"
          maxlength="120"
          required
          autofocus
        />
      </label>
      <details class="task-options" :open="Boolean(task)">
        <summary>Дополнительные поля</summary>
        <label
          >Начало
          <input v-model="fields.startDate" class="field" type="datetime-local"
        /></label>
        <label
          >Дедлайн
          <input v-model="fields.dueDate" class="field" type="datetime-local"
        /></label>
        <label
          >Приоритет
          <select v-model="fields.priority" class="field">
            <option :value="0">0 - низкий</option>
            <option :value="1">1 - обычный</option>
            <option :value="2">2 - высокий</option>
            <option :value="3">3 - критический</option>
          </select>
        </label>
        <label>Теги через запятую <input v-model="tags" class="field" /></label>
        <label
          >Напоминание
          <input v-model="fields.reminder" class="field" type="datetime-local"
        /></label>
      </details>
      <p v-if="error" class="dialog__status" role="alert">
        {{ error }}
      </p>
      <div class="dialog__actions">
        <button class="button" type="submit">Сохранить</button>
        <button class="button" type="button" @click="emit('close')">
          Отмена
        </button>
      </div>
    </form>
  </dialog>
</template>
