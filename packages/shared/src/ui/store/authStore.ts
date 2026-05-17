import type { User } from '../../data/types/user.types'
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

interface AuthStore {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean

  setUser: (user: User) => void
  clearUser: () => void
  setLoading: (loading: boolean) => void
}

export const useAuthStore = create<AuthStore>()(
  devtools(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true,

      setUser: (user) => set({ user, isAuthenticated: true, isLoading: false }, false, 'auth/setUser'),
      clearUser: () => set({ user: null, isAuthenticated: false, isLoading: false }, false, 'auth/clearUser'),
      setLoading: (loading) => set({ isLoading: loading }, false, 'auth/setLoading'),
    }),
    { name: 'AuthStore' }
  )
)