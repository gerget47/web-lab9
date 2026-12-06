import type { TodoRepository } from '../application/todos'
import type { Todo } from '../domain/todo'

export function todoRepository(tasks: Todo[]): TodoRepository {
  return {
    find(userId, id) {
      return tasks.find((task) => task.userId === userId && task.id === id)
    },
    put(task) {
      const index = tasks.findIndex(
        (item) => item.userId === task.userId && item.id === task.id
      )
      if (index < 0) tasks.push(task)
      else tasks.splice(index, 1, task)
    },
    remove(userId, id) {
      const index = tasks.findIndex(
        (task) => task.userId === userId && task.id === id
      )
      if (index >= 0) tasks.splice(index, 1)
    }
  }
}
