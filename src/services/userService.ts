import { request } from '@/api/http'
import type { User } from '@/types/user'

export function getCurrentUser() {
  return request<User>('/api/me')
}
