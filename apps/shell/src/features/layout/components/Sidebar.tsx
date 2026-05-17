import { NavLink } from 'react-router'
import { usePreferencesStore } from '@backoffice/shared'

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/users', label: 'Usuarios', icon: '👥' },
]

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = usePreferencesStore()

  return (
    <aside style={{
      width: sidebarCollapsed ? '60px' : '220px',
      minHeight: '100%',
      borderRight: '1px solid #e2e8f0',
      padding: '1rem 0',
      backgroundColor: '#f8fafc',
      transition: 'width 0.2s ease',
      overflow: 'hidden',
    }}>
      <button
        onClick={toggleSidebar}
        style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer', padding: '0.5rem', marginBottom: '0.5rem', textAlign: sidebarCollapsed ? 'center' : 'right' }}
      >
        {sidebarCollapsed ? '→' : '←'}
      </button>

      <nav>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            title={sidebarCollapsed ? link.label : undefined}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.6rem 1rem',
              textDecoration: 'none',
              color: isActive ? '#2563eb' : '#374151',
              backgroundColor: isActive ? '#eff6ff' : 'transparent',
              fontWeight: isActive ? 600 : 400,
              whiteSpace: 'nowrap',
            })}
          >
            <span>{link.icon}</span>
            {!sidebarCollapsed && link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}