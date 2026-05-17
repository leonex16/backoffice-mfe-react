export interface KpiMetric {
  id: string
  label: string
  value: number
  unit: 'number' | 'currency' | 'percentage'
  trend: number
  trendDirection: 'up' | 'down' | 'neutral'
}

export interface DailyUserStat {
  date: string
  newUsers: number
  activeUsers: number
}

export interface DashboardData {
  kpis: KpiMetric[]
  userStats: DailyUserStat[]
}