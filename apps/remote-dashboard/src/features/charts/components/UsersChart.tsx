import type { DailyUserStat } from "../../metrics/types/metrics.types"

interface UsersChartProps {
  data: DailyUserStat[]
}

export function UsersChart({ data }: UsersChartProps) {
  
  return (
    <div style={{
      padding: '1.5rem',
      borderRadius: '0.75rem',
      backgroundColor: '#fff',
      border: '1px solid #e2e8f0',
    }}>
      <h3 style={{ margin: '0 0 1.5rem', fontSize: '1rem', fontWeight: 600, color: '#111827' }}>
        Usuarios últimos 14 días (Placeholder)
      </h3>
      
      <div style={{ 
        height: '300px', 
        backgroundColor: '#f8fafc', 
        borderRadius: '0.5rem', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        border: '1px dashed #cbd5e1',
        color: '#64748b'
      }}>
        <div style={{ textAlign: 'center' }}>
          <p>Gráfico de {data.length} días</p>
          <p style={{ fontSize: '0.75rem' }}>Instala 'recharts' para ver el gráfico real</p>
          <div style={{ display: 'flex', gap: '4px', alignItems: 'flex-end', height: '60px', marginTop: '1rem', justifyContent: 'center' }}>
            {data.slice(-10).map((_, i) => (
              <div key={i} style={{ width: '12px', height: `${20 + Math.random() * 40}px`, backgroundColor: '#2563eb', borderRadius: '2px 2px 0 0' }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
