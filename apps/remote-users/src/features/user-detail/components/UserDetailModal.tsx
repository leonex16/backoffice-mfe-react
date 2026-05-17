import React, { useEffect, useState } from 'react'
import { formatDate } from '@backoffice/shared'
import type { User } from '@backoffice/shared'
import { fetchUserById } from '../../user-list/services/userService'
import { UserRoleBadge } from '../../user-list/components/UserRoleBadge'
import { UserStatusBadge } from '../../user-list/components/UserStatusBadge'

interface UserDetailModalProps {
  userId: string
  onClose: () => void
}

export function UserDetailModal({ userId, onClose }: UserDetailModalProps) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchUserById(userId).then((data) => {
      setUser(data)
      setIsLoading(false)
    })
  }, [userId])

  return (
    <div
      style={{
        position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)',
        display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 50,
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: '#fff', borderRadius: '0.75rem', padding: '2rem',
          width: '480px', maxWidth: '90vw', boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {isLoading ? (
          <p>Cargando...</p>
        ) : user ? (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700 }}>{user.name}</h2>
              <button onClick={onClose} style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '1.25rem', color: '#6b7280' }}>✕</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Row label="Email" value={user.email} />
              <Row label="Rol" value={<UserRoleBadge role={user.role} />} />
              <Row label="Estado" value={<UserStatusBadge isActive={user.isActive} />} />
              <Row label="Registrado" value={formatDate(user.createdAt)} />
              <Row label="ID" value={<code style={{ fontSize: '0.8rem', color: '#6b7280' }}>{user.id}</code>} />
            </div>
          </>
        ) : (
          <p>Usuario no encontrado</p>
        )}
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px solid #f1f5f9' }}>
      <span style={{ fontSize: '0.875rem', color: '#6b7280', fontWeight: 500 }}>{label}</span>
      <span style={{ fontSize: '0.875rem', color: '#111827' }}>{value}</span>
    </div>
  )
}
