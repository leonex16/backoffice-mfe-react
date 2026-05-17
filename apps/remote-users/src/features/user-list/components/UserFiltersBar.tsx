import type { UserRole } from '@backoffice/shared'

interface UserFiltersBarProps {
  search: string
  onSearchChange: (v: string) => void
  roleFilter: UserRole | undefined
  onRoleChange: (v: UserRole | undefined) => void
}

export function UserFiltersBar({ search, onSearchChange, roleFilter, onRoleChange }: UserFiltersBarProps) {
  return (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
      <input
        type="text"
        placeholder="Buscar por nombre o email..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        style={{
          padding: '0.5rem 0.75rem',
          border: '1px solid #e2e8f0',
          borderRadius: '0.375rem',
          fontSize: '0.875rem',
          width: '280px',
        }}
      />

      <select
        value={roleFilter ?? ''}
        onChange={(e) => onRoleChange((e.target.value as UserRole) || undefined)}
        style={{
          padding: '0.5rem 0.75rem',
          border: '1px solid #e2e8f0',
          borderRadius: '0.375rem',
          fontSize: '0.875rem',
          backgroundColor: '#fff',
        }}
      >
        <option value="">Todos los roles</option>
        <option value="admin">Admin</option>
        <option value="editor">Editor</option>
        <option value="viewer">Viewer</option>
      </select>
    </div>
  )
}
