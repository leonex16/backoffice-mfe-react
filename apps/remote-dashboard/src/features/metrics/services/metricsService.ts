import type { DashboardData } from "../types/metrics.types"

function generateUserStats() {
  const stats = []
  const today = new Date()

  for (let i = 13; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    stats.push({
      date: date.toISOString().split('T')[0],
      newUsers: Math.floor(Math.random() * 50) + 10,
      activeUsers: Math.floor(Math.random() * 200) + 100,
    })
  }

  return stats
}

export async function fetchDashboardData(): Promise<DashboardData> {
  
  await new Promise((resolve) => setTimeout(resolve, 600))

  return {
    kpis: [
      {
        id: 'total-users',
        label: 'Usuarios totales',
        value: 4821,
        unit: 'number',
        trend: 12.5,
        trendDirection: 'up',
      },
      {
        id: 'active-users',
        label: 'Usuarios activos',
        value: 1342,
        unit: 'number',
        trend: 3.2,
        trendDirection: 'up',
      },
      {
        id: 'revenue',
        label: 'Revenue mensual',
        value: 48200,
        unit: 'currency',
        trend: -1.8,
        trendDirection: 'down',
      },
      {
        id: 'conversion',
        label: 'Tasa de conversión',
        value: 3.7,
        unit: 'percentage',
        trend: 0.4,
        trendDirection: 'up',
      },
    ],
    userStats: generateUserStats(),
  }
}
