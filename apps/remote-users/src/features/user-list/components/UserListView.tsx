import { useNavigate } from 'react-router'
import { DataTable, formatDate } from '@backoffice/shared'
import type { User } from '@backoffice/shared'
import { useUserList } from '../hooks/useUserList'
import { UserFiltersBar } from './UserFiltersBar'
import { UserRoleBadge } from './UserRoleBadge'
import { UserStatusBadge } from './UserStatusBadge'
import { Paginator } from './Paginator'

export function UserListView() {
  const {
    result, isLoading,
    search, setSearch,
    roleFilter, setRoleFilter,
    page, setPage,
  } = useUserList()

  const navigate = useNavigate()

  const columns = [
    {
      key: 'name' as const,
      header: 'Nombre',
      render: (user: User) => (
        <button
          onClick={() => navigate(user.id)}
          style={{
            background: 'none', border: 'none', padding: 0,
            cursor: 'pointer', color: '#2563eb', fontWeight: 500, fontSize: '0.875rem',
          }}
        >
          {user.name}
        </button>
      ),
    },
    { key: 'email' as const, header: 'Email' },
    {
      key: 'role' as const,
      header: 'Rol',
      render: (user: User) => <UserRoleBadge role={user.role} />,
    },
    {
      key: 'isActive' as const,
      header: 'Estado',
      render: (user: User) => <UserStatusBadge isActive={user.isActive} />,
    },
    {
      key: 'createdAt' as const,
      header: 'Registrado',
      render: (user: User) => formatDate(user.createdAt),
    },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700 }}>Usuarios</h1>

      <div style={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '0.75rem', padding: '1.5rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <UserFiltersBar
            search={search}
            onSearchChange={setSearch}
            roleFilter={roleFilter}
            onRoleChange={setRoleFilter}
          />
        </div>

        <DataTable<User>
          data={result?.items ?? []}
          columns={columns}
          isLoading={isLoading}
          keyExtractor={(u) => u.id}
          emptyMessage="No se encontraron usuarios"
        />

        {result && (
          <Paginator
            page={page}
            totalPages={result.totalPages}
            total={result.total}
            onPageChange={setPage}
          />
        )}
      </div>
    </div>
  )
}