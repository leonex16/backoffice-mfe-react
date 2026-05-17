import type { User, UserFilters, PaginatedResult } from '@backoffice/shared'
import { useNotificationStore } from '@backoffice/shared'

const MOCK_USERS: User[] = Array.from({ length: 47 }, (_, i) => ({
  id: `user-${i + 1}`,
  name: ['Ana García', 'Carlos López', 'María Rodríguez', 'Juan Martínez', 'Laura Fernández'][i % 5],
  email: `usuario${i + 1}@empresa.com`,
  role: (['admin', 'editor', 'viewer'] as const)[i % 3],
  isActive: i % 7 !== 0,
  createdAt: new Date(Date.now() - i * 86_400_000 * 3).toISOString(),
  avatarUrl: undefined,
}))

export async function fetchUsers(filters: UserFilters): Promise<PaginatedResult<User>> {
  await new Promise((resolve) => setTimeout(resolve, 400))

  let filtered = MOCK_USERS

  if (filters.search) {
    const q = filters.search.toLowerCase()
    filtered = filtered.filter(
      (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    )
  }

  if (filters.role) {
    filtered = filtered.filter((u) => u.role === filters.role)
  }

  if (filters.isActive !== undefined) {
    filtered = filtered.filter((u) => u.isActive === filters.isActive)
  }

  const page = filters.page ?? 1
  const pageSize = filters.pageSize ?? 10
  const total = filtered.length
  const totalPages = Math.ceil(total / pageSize)
  const items = filtered.slice((page - 1) * pageSize, page * pageSize)

  return { items, total, page, pageSize, totalPages }
}

export async function fetchUserById(id: string): Promise<User | null> {
  await new Promise((resolve) => setTimeout(resolve, 200))
  return MOCK_USERS.find((u) => u.id === id) ?? null
}

export async function deleteUser(id: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 400))

  
  if (Math.random() > 0.3) {
    useNotificationStore.getState().addNotification({
      type: 'success',
      title: 'Usuario eliminado',
      message: `El usuario ${id} fue eliminado correctamente`,
    })
  } else {
    useNotificationStore.getState().addNotification({
      type: 'error',
      title: 'Error al eliminar',
      message: 'No se pudo eliminar el usuario. Intentá de nuevo.',
      duration: 0,
    })
  }
}