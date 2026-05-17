import type { RouteObject } from 'react-router'

export const usersRoutes: RouteObject[] = [
  {
    index: true,
    lazy: () => import('./features/user-list/components/UserListView').then(m => ({
      Component: m.UserListView
    })),
  },
  {
    path: ':id',
    loader: async ({ params }) => {
      const { fetchUserById } = await import('./features/user-list/services/userService')
      const user = await fetchUserById(params.id!)
      if (!user) throw new Response('Usuario no encontrado', { status: 404 })
      return { user }
    },
    lazy: () => import('./features/user-detail/components/UserDetailView').then(m => ({
      Component: m.UserDetailView
    })),
  },
]