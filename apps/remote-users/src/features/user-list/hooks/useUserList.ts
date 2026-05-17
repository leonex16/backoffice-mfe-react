import { useState, useEffect } from 'react'
import { useDebounce } from '@backoffice/shared'
import type { User, UserFilters, UserRole, PaginatedResult } from '@backoffice/shared'
import { fetchUsers } from '../services/userService'

interface UseUserListResult {
  result: PaginatedResult<User> | null
  isLoading: boolean
  search: string
  setSearch: (v: string) => void
  roleFilter: UserRole | undefined
  setRoleFilter: (v: UserRole | undefined) => void
  page: number
  setPage: (v: number) => void
}

export function useUserList(): UseUserListResult {
  const [result, setResult] = useState<PaginatedResult<User> | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState<UserRole | undefined>()
  const [page, setPage] = useState(1)

  const debouncedSearch = useDebounce(search, 300)

  useEffect(() => {
    setPage(1)
  }, [debouncedSearch, roleFilter])

  useEffect(() => {
    let cancelled = false
    setIsLoading(true)

    const filters: UserFilters = {
      search: debouncedSearch || undefined,
      role: roleFilter,
      page,
      pageSize: 10,
    }

    fetchUsers(filters).then((data) => {
      if (!cancelled) {
        setResult(data)
        setIsLoading(false)
      }
    })

    return () => { cancelled = true }
  }, [debouncedSearch, roleFilter, page])

  return { result, isLoading, search, setSearch, roleFilter, setRoleFilter, page, setPage }
}
