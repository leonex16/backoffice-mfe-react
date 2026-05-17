import { Spinner } from '@backoffice/shared'
import { KpiCard } from './KpiCard'
import type { KpiMetric } from '../types/metrics.types'

interface KpiGridProps {
  metrics: KpiMetric[]
  isLoading: boolean
}

export function KpiGrid({ metrics, isLoading }: KpiGridProps) {
  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
        <Spinner size="lg" />
      </div>
    )
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '1rem',
    }}>
      {metrics.map((metric) => (
        <KpiCard key={metric.id} metric={metric} />
      ))}
    </div>
  )
}
