import { useState, useEffect } from 'react'
import { fetchDashboardData } from '../services/metricsService'
import type { DashboardData } from '../types/metrics.types'

interface UseMetricsResult {
  data: DashboardData | null
  isLoading: boolean
  error: string | null
  refetch: () => void
}

export function useMetrics(): UseMetricsResult {
  const [data, setData] = useState<DashboardData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [trigger, setTrigger] = useState(0)

  useEffect(() => {
    let cancelled = false
    setIsLoading(true)
    setError(null)

    fetchDashboardData()
      .then((result) => {
        if (!cancelled) {
          setData(result)
          setIsLoading(false)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('No se pudieron cargar las métricas')
          setIsLoading(false)
        }
      })

    return () => { cancelled = true }
  }, [trigger])

  return { data, isLoading, error, refetch: () => setTrigger((t) => t + 1) }
}
