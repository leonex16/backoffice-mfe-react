import { Suspense, lazy, useState } from 'react'

const DashboardPage = lazy(() => import('remoteDashboard/DashboardPage'))
const UsersPage = lazy(() => import('remoteUsers/UsersPage'))

function App() {
  const [view, setView] = useState<'dashboard' | 'users'>('dashboard')

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif' }}>
      <header style={{ 
        display: 'flex', 
        gap: '1rem', 
        padding: '1rem', 
        background: '#f4f3ec',
        borderBottom: '1px solid #e5e4e7' 
      }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Backoffice Shell</h1>
        <nav style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={() => setView('dashboard')}
            style={{ fontWeight: view === 'dashboard' ? 'bold' : 'normal' }}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setView('users')}
            style={{ fontWeight: view === 'users' ? 'bold' : 'normal' }}
          >
            Usuarios
          </button>
        </nav>
      </header>

      <main>
        <Suspense fallback={<div style={{ padding: '2rem' }}>Cargando...</div>}>
          {view === 'dashboard' ? <DashboardPage /> : <UsersPage />}
        </Suspense>
      </main>
    </div>
  )
}

export default App