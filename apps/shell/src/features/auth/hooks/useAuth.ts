import { useState, useEffect } from 'react'
import type { User } from '@backoffice/shared'
import type { AuthState } from '../types/auth.types'

interface StoredUser extends User {
  password?: never
}

async function fetchCurrentUser(): Promise<StoredUser | null> {
  try {
    const response = await fetch('/api/me', { credentials: 'include' })

    if (!response.ok) return null

    const body = await response.json()
    return body.success ? body.data : null
  } catch {
    return null
  }
}

export function useAuth(): AuthState & { logout: () => Promise<void> } {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  })

  useEffect(() => {
    fetchCurrentUser().then((user) => {
      setState({
        user,
        isAuthenticated: user !== null,
        isLoading: false,
      })
    })
  }, [])

  const logout = async () => {
    await fetch('/api/logout', { method: 'POST', credentials: 'include' })
    setState({ user: null, isAuthenticated: false, isLoading: false })
  }

  return { ...state, logout }
}