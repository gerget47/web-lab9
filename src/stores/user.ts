import { defineStore } from 'pinia'
import { authenticateUser, registerUser } from '../application/auth'
import type { User } from '../domain/user'
import { browserCredentials } from '../infrastructure/browser'

interface UserState {
  users: User[]
  currentId: string | null
}

export const useUserStore = defineStore('lab7-user', {
  state: (): UserState => ({ users: [], currentId: null }),
  getters: {
    currentUser: (state) =>
      state.users.find((user) => user.id === state.currentId)
  },
  actions: {
    async register(email: string, password: string, confirmation: string) {
      const result = await registerUser(
        this.users,
        browserCredentials,
        email,
        password,
        confirmation
      )
      if ('error' in result) return result.error
      this.users.push(result.user)
      return ''
    },
    async login(email: string, password: string) {
      const user = await authenticateUser(
        this.users,
        browserCredentials,
        email,
        password
      )
      if (!user) return 'Неверный email или пароль'
      this.currentId = user.id
      return ''
    },
    logout() {
      this.currentId = null
    }
  },
  persist: true
})
