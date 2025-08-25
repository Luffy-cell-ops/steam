import { cookies } from 'next/headers'
import { randomUUID } from 'crypto'

export function getOrSetUserId(): string {
  const store = cookies()
  const existing = store.get('uid')?.value
  if (existing) return existing
  const id = randomUUID()
  store.set('uid', id, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 365 * 5 })
  return id
}

