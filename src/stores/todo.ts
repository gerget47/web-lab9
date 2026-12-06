import { defineStore } from 'pinia'
import { useUserStore } from './user'
import type { Todo, TodoFields } from '../domain/todo'
import {
  rescheduleTodo,
  saveTodo,
  takeReminders,
  toggleTodo
} from '../application/todos'
import { newId } from '../infrastructure/browser'
import { todoRepository } from '../infrastructure/todoRepository'

export const useTodoStore = defineStore('lab7-todo', {
  state: (): { tasks: Todo[] } => ({ tasks: [] }),
  getters: {
    ownTasks(state) {
      const userId = useUserStore().currentUser?.id
      return state.tasks.filter((task) => task.userId === userId)
    }
  },
  actions: {
    save(fields: TodoFields, id?: string) {
      const userId = useUserStore().currentUser?.id
      return userId
        ? saveTodo(todoRepository(this.tasks), userId, newId, fields, id)
        : 'Войдите в аккаунт'
    },
    toggle(id: string) {
      const userId = useUserStore().currentUser?.id
      if (userId) toggleTodo(todoRepository(this.tasks), userId, id)
    },
    remove(id: string) {
      const userId = useUserStore().currentUser?.id
      if (userId) todoRepository(this.tasks).remove(userId, id)
    },
    move(id: string, from: string, to: string) {
      const userId = useUserStore().currentUser?.id
      if (userId)
        rescheduleTodo(todoRepository(this.tasks), userId, id, from, to)
    },
    reminders(now: Date) {
      return takeReminders(todoRepository(this.tasks), this.ownTasks, now)
    }
  },
  persist: {
    afterHydrate({ store }) {
      store.tasks = store.tasks.map((task: Todo) => ({
        ...task,
        priority: task.priority ?? 1,
        tags: task.tags ?? [],
        startDate: task.startDate ?? '',
        dueDate: task.dueDate ?? '',
        reminder: task.reminder ?? '',
        reminded: task.reminded ?? false
      }))
    }
  }
})
