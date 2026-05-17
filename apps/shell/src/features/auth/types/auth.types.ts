import type { User } from "@backoffice/shared"

export type { User }

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}