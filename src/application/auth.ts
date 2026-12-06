import { normalizeEmail, validateRegistration } from '../domain/user'
import type { User } from '../domain/user'

export interface Credentials {
  newId(): string
  hash(password: string, salt: string): Promise<string>
}

export async function registerUser(
  users: User[],
  credentials: Credentials,
  emailInput: string,
  password: string,
  confirmation: string
): Promise<{ user: User } | { error: string }> {
  const email = normalizeEmail(emailInput)
  const error = validateRegistration(email, password, confirmation)
  if (error) return { error }
  if (users.some((user) => user.email === email))
    return { error: 'Этот email уже зарегистрирован' }

  const salt = credentials.newId()
  const hash = await credentials.hash(password, salt)
  if (users.some((user) => user.email === email))
    return { error: 'Этот email уже зарегистрирован' }
  return { user: { id: credentials.newId(), email, salt, hash } }
}

export async function authenticateUser(
  users: User[],
  credentials: Credentials,
  email: string,
  password: string
) {
  const user = users.find((account) => account.email === normalizeEmail(email))
  return user && user.hash === (await credentials.hash(password, user.salt))
    ? user
    : undefined
}
