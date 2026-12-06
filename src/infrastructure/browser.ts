import type { Credentials } from '../application/auth'

export const newId = () => crypto.randomUUID()

export const browserCredentials: Credentials = {
  newId,
  async hash(password, salt) {
    const encoder = new TextEncoder()
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(password),
      'PBKDF2',
      false,
      ['deriveBits']
    )
    const bits = await crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt: encoder.encode(salt),
        iterations: 100000,
        hash: 'SHA-256'
      },
      key,
      256
    )
    return Array.from(new Uint8Array(bits), (byte) =>
      byte.toString(16).padStart(2, '0')
    ).join('')
  }
}
