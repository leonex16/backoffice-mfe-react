
import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router'
import { LoginPage, ProtectedRoute } from '../features/auth'
import { AppLayout } from '../features/layout'
import { RemoteErrorBoundary } from './RemoteErrorBoundary'
import { usersRoutes } from 'remoteUsers/routes'

const DashboardPage = lazy(() => import('remoteDashboard/DashboardPage'))

const RemoteWrapper = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={<div>Cargando módulo...</div>}>{children}</Suspense>
)

export const router = createBrowserRouter([
  {
    hydrateFallbackElement: <div>Cargando...</div>,
    path: '/login',
    element: <LoginPage />,
  },
  {
    hydrateFallbackElement: <div>Cargando...</div>,
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/', element: <Navigate to="/dashboard" replace /> },
          {
            path: '/dashboard',
            element: <RemoteWrapper><DashboardPage /></RemoteWrapper>,
            ErrorBoundary: RemoteErrorBoundary,
          },
          {
            path: '/users',
            children: usersRoutes,
            ErrorBoundary: RemoteErrorBoundary,
          },
        ],
      },
    ],
  },
])