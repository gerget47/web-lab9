export interface User {
  id: string
  email: string
  salt: string
  hash: string
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

export function validateRegistration(
  email: string,
  password: string,
  confirmation: string
): string {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return 'Введите корректный email'
  if (!password) return 'Введите пароль'
  if (password !== confirmation) return 'Пароли не совпадают'
  return ''
}
