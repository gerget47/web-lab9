<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useTodoStore } from '../stores/todo'
import { selectTodos, taskOnDay, upcomingDays } from '../application/todos'
import type { TodoView } from '../application/todos'
import { dayKey } from '../domain/todo'
import type { Todo, TodoFields } from '../domain/todo'
import TodoList from '../components/TodoList.vue'
import AddTodoModal from '../components/AddTodoModal.vue'
import SearchBar from '../components/SearchBar.vue'
import WeekBoard from '../components/WeekBoard.vue'

const tabs: { value: TodoView; label: string }[] = [
  { value: 'search', label: 'Поиск' },
  { value: 'all', label: 'Все' },
  { value: 'today', label: 'На сегодня' },
  { value: 'upcoming', label: 'Грядущие' },
  { value: 'done', label: 'Выполненные' }
]
const todo = useTodoStore()
const view = ref<TodoView>('all')
const search = ref('')
const tagQuery = ref('')
const now = ref(new Date())
const modalOpen = ref(false)
const editingTask = ref<Todo | null>(null)
const error = ref('')
let modalTrigger: HTMLElement | null = null
let timer: ReturnType<typeof setInterval>

onMounted(() => {
  timer = setInterval(() => {
    now.value = new Date()
  }, 10000)
})
onUnmounted(() => clearInterval(timer))

const tags = computed(() =>
  tagQuery.value
    .split(',')
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean)
)
const visibleTasks = computed(() =>
  selectTodos(todo.ownTasks, view.value, now.value, search.value, tags.value)
)
const formatDay = new Intl.DateTimeFormat('ru-RU', {
  weekday: 'short',
  day: 'numeric',
  month: 'short'
})
const week = computed(() =>
  upcomingDays(now.value).map((day) => {
    const key = dayKey(day)
    return {
      key,
      label: formatDay.format(day),
      tasks: visibleTasks.value.filter((task) => taskOnDay(task, key))
    }
  })
)

function selectTag(tag: string) {
  search.value = ''
  tagQuery.value = tag
  view.value = 'search'
}

function openModal(task: Todo | null = null) {
  const active = document.activeElement
  modalTrigger = active instanceof HTMLElement ? active : null
  editingTask.value = task
  error.value = ''
  modalOpen.value = true
}

function closeModal() {
  modalOpen.value = false
  editingTask.value = null
  nextTick(() => modalTrigger?.focus())
}

function saveTask(fields: TodoFields) {
  error.value = todo.save(fields, editingTask.value?.id)
  if (!error.value) closeModal()
}
</script>

<template>
  <h1 class="page-title">Мои задачи</h1>
  <div class="task-tabs" role="group" aria-label="Представление задач">
    <button
      v-for="tab in tabs"
      :key="tab.value"
      class="button"
      type="button"
      :aria-pressed="view === tab.value"
      @click="view = tab.value"
    >
      {{ tab.label }}
    </button>
  </div>
  <div class="app__toolbar">
    <template v-if="view === 'search'">
      <SearchBar v-model="search" />
      <label class="app__search"
        >Теги через запятую
        <input v-model="tagQuery" class="field" type="search" />
      </label>
    </template>
    <button class="button" type="button" @click="openModal()">
      Добавить задачу
    </button>
  </div>
  <WeekBoard
    v-if="view === 'upcoming'"
    :days="week"
    @move="todo.move"
    @edit="openModal"
  />
  <TodoList
    :tasks="visibleTasks"
    :searching="view === 'search'"
    @toggle="todo.toggle($event.id)"
    @edit="openModal"
    @delete="todo.remove($event.id)"
    @tag="selectTag"
  />
  <AddTodoModal
    v-if="modalOpen"
    :task="editingTask"
    :error="error"
    @save="saveTask"
    @close="closeModal"
  />
</template>
