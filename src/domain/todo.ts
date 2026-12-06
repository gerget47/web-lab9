export type Priority = 0 | 1 | 2 | 3

export interface TodoFields {
  title: string
  priority: Priority
  startDate: string
  dueDate: string
  tags: string[]
  reminder: string
}

export interface Todo extends TodoFields {
  id: string
  userId: string
  done: boolean
  reminded: boolean
}

export function parseDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return null
  const date = new Date(value)
  return Number.isNaN(date.getTime()) || localDateTime(date) !== value
    ? null
    : date
}

const pad = (value: number) => String(value).padStart(2, '0')

export function dayKey(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function localDateTime(date: Date): string {
  return `${dayKey(date)}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function validateTodo(fields: TodoFields): string {
  if (!fields.title.trim()) return 'Введите название задачи'
  if (fields.title.trim().length > 120)
    return 'Название должно быть не длиннее 120 символов'
  if (![0, 1, 2, 3].includes(fields.priority))
    return 'Выберите приоритет от 0 до 3'
  if (
    [fields.startDate, fields.dueDate, fields.reminder].some(
      (value) => value && !parseDate(value)
    )
  ) {
    return 'Проверьте даты и время'
  }
  if (fields.startDate && fields.dueDate && fields.startDate > fields.dueDate) {
    return 'Дедлайн должен быть не раньше начала'
  }
  return ''
}

export function normalizeTags(tags: string[]): string[] {
  return [
    ...new Set(tags.map((tag) => tag.trim().toLowerCase()).filter(Boolean))
  ]
}

export function moveTodoDates(
  task: Todo,
  from: string,
  to: string
): Pick<TodoFields, 'startDate' | 'dueDate'> {
  const offset = Math.round((Date.parse(to) - Date.parse(from)) / 86400000)

  function shift(value: string): string {
    const date = parseDate(value)
    if (!date) return value
    date.setDate(date.getDate() + offset)
    return localDateTime(date)
  }

  return { startDate: shift(task.startDate), dueDate: shift(task.dueDate) }
}
