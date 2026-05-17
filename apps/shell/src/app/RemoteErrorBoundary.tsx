import { isRouteErrorResponse, useRouteError } from 'react-router'

export function RemoteErrorBoundary() {
  const error = useRouteError()

  const message = isRouteErrorResponse(error)
    ? `Error ${error.status}: ${error.statusText}`
    : error instanceof Error
      ? error.message
      : 'No se pudo cargar este módulo'

  return (
    <div style={{
      padding: '2rem',
      margin: '2rem',
      borderRadius: '0.75rem',
      border: '1px solid #fee2e2',
      backgroundColor: '#fef2f2',
      color: '#991b1b',
      textAlign: 'center',
    }}>
      <h3 style={{ margin: '0 0 0.5rem' }}>Módulo no disponible</h3>
      <p style={{ margin: '0 0 1rem', fontSize: '0.875rem' }}>{message}</p>
      <p style={{ margin: 0, fontSize: '0.8rem', color: '#b91c1c' }}>
        El resto del sistema sigue funcionando.
      </p>
    </div>
  )
}