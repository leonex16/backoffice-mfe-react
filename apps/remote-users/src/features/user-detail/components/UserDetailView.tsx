import { useNavigate, useLoaderData } from 'react-router'
import { formatDate } from '@backoffice/shared'
import type { User } from '@backoffice/shared'
import { UserRoleBadge } from '../../user-list/components/UserRoleBadge'
import { UserStatusBadge } from '../../user-list/components/UserStatusBadge'

export function UserDetailView() {
  const { user } = useLoaderData() as { user: User }
  const navigate = useNavigate()

  return (
    <div style={{ maxWidth: '600px' }}>
      <button
        onClick={() => navigate(-1)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#2563eb', fontSize: '0.875rem', padding: 0, marginBottom: '1.5rem' }}
      >
        ← Volver a usuarios
      </button>

      <h1 style={{ margin: '0 0 0.5rem', fontSize: '1.5rem', fontWeight: 700 }}>{user.name}</h1>
      <p style={{ margin: '0 0 2rem', color: '#6b7280' }}>{user.email}</p>

      <div style={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '0.75rem', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Field label="Rol"><UserRoleBadge role={user.role} /></Field>
        <Field label="Estado"><UserStatusBadge isActive={user.isActive} /></Field>
        <Field label="Registrado"><span>{formatDate(user.createdAt)}</span></Field>
        <Field label="ID"><code style={{ fontSize: '0.8rem', color: '#6b7280' }}>{user.id}</code></Field>
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px solid #f1f5f9' }}>
      <span style={{ fontSize: '0.875rem', color: '#6b7280', fontWeight: 500 }}>{label}</span>
      {children}
    </div>
  )
}