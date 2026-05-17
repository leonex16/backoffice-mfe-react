export type UserRole = 'admin' | 'editor' | 'viewer'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatarUrl?: string
  createdAt: string
  isActive: boolean
}

export interface UserFilters {
  search?: string
  role?: UserRole
  isActive?: boolean
  page?: number
  pageSize?: number
}