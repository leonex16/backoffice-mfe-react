export interface StoredUser {
  id: string
  name: string
  email: string
  password: string
  role: 'admin' | 'editor' | 'viewer'
  isActive: boolean
  createdAt: string
  avatarUrl?: string
}

export const USERS: StoredUser[] = [
  {
    id: 'user-1',
    name: 'Admin Usuario',
    email: 'admin@backoffice.com',
    password: 'admin123',
    role: 'admin',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'user-2',
    name: 'Editor Demo',
    email: 'editor@backoffice.com',
    password: 'editor123',
    role: 'editor',
    isActive: true,
    createdAt: '2024-03-15T00:00:00Z',
  },
]

export function findUserByEmail(email: string): StoredUser | undefined {
  return USERS.find((u) => u.email === email)
}

export function findUserById(id: string): StoredUser | undefined {
  return USERS.find((u) => u.id === id)
}