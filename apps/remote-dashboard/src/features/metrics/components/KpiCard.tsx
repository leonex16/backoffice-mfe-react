import { formatCurrency } from '@backoffice/shared'
import type { KpiMetric } from '../types/metrics.types'

interface KpiCardProps {
  metric: KpiMetric
}

function formatValue(metric: KpiMetric): string {
  if (metric.unit === 'currency') return formatCurrency(metric.value)
  if (metric.unit === 'percentage') return `${metric.value}%`
  return metric.value.toLocaleString('es-AR')
}

export function KpiCard({ metric }: KpiCardProps) {
  const trendColor = {
    up: '#16a34a',
    down: '#dc2626',
    neutral: '#6b7280',
  }[metric.trendDirection]

  const trendSymbol = metric.trendDirection === 'up' ? '↑' : metric.trendDirection === 'down' ? '↓' : '→'

  return (
    <div style={{
      padding: '1.5rem',
      borderRadius: '0.75rem',
      backgroundColor: '#fff',
      border: '1px solid #e2e8f0',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    }}>
      <p style={{ margin: 0, fontSize: '0.875rem', color: '#6b7280', fontWeight: 500 }}>
        {metric.label}
      </p>
      <p style={{ margin: '0.5rem 0 0', fontSize: '2rem', fontWeight: 700, color: '#111827' }}>
        {formatValue(metric)}
      </p>
      <p style={{ margin: '0.5rem 0 0', fontSize: '0.875rem', color: trendColor, fontWeight: 500 }}>
        {trendSymbol} {Math.abs(metric.trend)}% vs mes anterior
      </p>
    </div>
  )
}
