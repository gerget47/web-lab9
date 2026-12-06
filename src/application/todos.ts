import {
  dayKey,
  moveTodoDates,
  normalizeTags,
  parseDate,
  validateTodo
} from '../domain/todo'
import type { Todo, TodoFields } from '../domain/todo'

export type TodoView = 'search' | 'all' | 'today' | 'upcoming' | 'done'

export interface TodoRepository {
  find(userId: string, id: string): Todo | undefined
  put(task: Todo): void
  remove(userId: string, id: string): void
}

export function saveTodo(
  repo: TodoRepository,
  userId: string,
  newId: () => string,
  fields: TodoFields,
  id?: string
): string {
  const error = validateTodo(fields)
  if (error) return error
  const task = id ? repo.find(userId, id) : undefined
  if (id && !task) return 'Задача не найдена'

  repo.put({
    ...fields,
    id: task?.id ?? newId(),
    userId,
    done: task?.done ?? false,
    reminded: task?.reminder === fields.reminder ? task.reminded : false,
    title: fields.title.trim(),
    tags: normalizeTags(fields.tags)
  })
  return ''
}

export function rescheduleTodo(
  repo: TodoRepository,
  userId: string,
  id: string,
  from: string,
  to: string
) {
  const task = repo.find(userId, id)
  if (
    !task ||
    ![task.startDate, task.dueDate].some((date) => date.slice(0, 10) === from)
  )
    return
  const updated = { ...task, ...moveTodoDates(task, from, to) }
  if (!validateTodo(updated)) repo.put(updated)
}

export function toggleTodo(repo: TodoRepository, userId: string, id: string) {
  const task = repo.find(userId, id)
  if (task) repo.put({ ...task, done: !task.done })
}

export function taskOnDay(task: Todo, day: string): boolean {
  return [task.startDate, task.dueDate].some(
    (date) => date.slice(0, 10) === day
  )
}

export function upcomingDays(now: Date): Date[] {
  return Array.from(
    { length: 7 },
    (_, index) =>
      new Date(now.getFullYear(), now.getMonth(), now.getDate() + index + 1)
  )
}

export function selectTodos(
  tasks: Todo[],
  view: TodoView,
  now: Date,
  search = '',
  tags: string[] = []
): Todo[] {
  const query = search.trim().toLowerCase()
  const days = upcomingDays(now).map(dayKey)
  const at = (value: string) => value || '9999-12-31T23:59'

  return tasks
    .filter((task) => {
      switch (view) {
        case 'search':
          return (
            task.title.toLowerCase().includes(query) &&
            tags.every((tag) => task.tags.includes(tag))
          )
        case 'today':
          return taskOnDay(task, dayKey(now))
        case 'upcoming':
          return days.some((day) => taskOnDay(task, day))
        case 'done':
          return task.done
        case 'all':
          return true
      }
    })
    .sort(
      (a, b) =>
        b.priority - a.priority ||
        at(a.dueDate).localeCompare(at(b.dueDate)) ||
        at(a.startDate).localeCompare(at(b.startDate))
    )
}

export function takeReminders(
  repo: TodoRepository,
  tasks: Todo[],
  now: Date
): Todo[] {
  const due = tasks.filter((task) => {
    const time = parseDate(task.reminder)
    return !task.done && !task.reminded && time !== null && time <= now
  })
  for (const task of due) repo.put({ ...task, reminded: true })
  return due
}
