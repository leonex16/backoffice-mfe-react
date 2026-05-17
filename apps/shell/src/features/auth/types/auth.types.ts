import { User } from "@backoffice/shared"

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}