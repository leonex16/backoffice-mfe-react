import { useAuthContext, useTheme } from '@backoffice/shared'

export function Navbar() {
  const { user, logout } = useAuthContext()
  const { theme, toggleTheme } = useTheme()

  if (!user) return null

  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 1.5rem',
      height: '56px',
      borderBottom: '1px solid #e2e8f0',
      backgroundColor: theme === 'dark' ? '#1e293b' : '#fff',
      color: theme === 'dark' ? '#f8fafc' : '#111827',
    }}>
      <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>Backoffice</span>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button onClick={toggleTheme} title="Cambiar tema">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <span>{user.name}</span>
        <button onClick={logout}>Salir</button>
      </div>
    </header>
  )
}