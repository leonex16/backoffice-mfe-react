import { useEffect } from 'react'
import { RouterProvider } from 'react-router/dom'
import { AuthProvider, ThemeProvider, ToastContainer, useAuthStore } from '@backoffice/shared'
import { useAuth } from '../features/auth'
import { router } from './router'

function StoreSync() {
  const auth = useAuth()
  const { setUser, clearUser, setLoading } = useAuthStore()

  useEffect(() => {
    if (auth.isLoading) {
      setLoading(true)
      return
    }
    if (auth.user) {
      setUser(auth.user)
    } else {
      clearUser()
    }
  }, [auth.user, auth.isLoading, setUser, clearUser, setLoading])

  return null
}

export function AppProviders() {
  const authStore = useAuthStore()

  return (
    <ThemeProvider>
      <AuthProvider value={{
        user: authStore.user,
        isAuthenticated: authStore.isAuthenticated,
        logout: async () => {
          await fetch('/api/logout', { method: 'POST', credentials: 'include' })
          authStore.clearUser()
        },
      }}>
        <StoreSync />
        <RouterProvider router={router} />
        <ToastContainer />
      </AuthProvider>
    </ThemeProvider>
  )
}