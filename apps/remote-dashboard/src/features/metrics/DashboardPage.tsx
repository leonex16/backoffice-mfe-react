import { useAuthContext } from '@backoffice/shared'
import { useMetrics } from './hooks/useMetrics'
import { KpiGrid } from './components/KpiGrid'
import { UsersChart } from '../charts/components/UsersChart'

function DashboardPage() {
  const { user } = useAuthContext()
  const { data, isLoading, error, refetch } = useMetrics()

  if (error) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: '#dc2626' }}>
        <p>{error}</p>
        <button onClick={refetch}>Reintentar</button>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: '0 0 0.25rem', fontSize: '1.5rem', fontWeight: 700 }}>Dashboard</h1>
          <p style={{ margin: 0, color: '#6b7280', fontSize: '0.875rem' }}>
            Bienvenido, {user?.name ?? 'usuario'}
          </p>
        </div>
        <button onClick={refetch} disabled={isLoading}>
          {isLoading ? 'Actualizando...' : 'Actualizar'}
        </button>
      </div>

      <KpiGrid metrics={data?.kpis ?? []} isLoading={isLoading} />
      {data && <UsersChart data={data.userStats} />}
    </div>
  )
}

export default DashboardPage