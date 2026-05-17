import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'
import { sharedDependencies, sharedBuildOptions } from '../../vite.base.config'

const dashboardUrl = process.env.VITE_APP_URL || 'http://localhost:3001'

export default defineConfig({
  base: dashboardUrl,
  plugins: [
    react(),
    federation({
      name: 'remoteDashboard',
      filename: 'remoteEntry.js',
      manifest: true,
      exposes: {
        './DashboardPage': './src/features/metrics/DashboardPage',
      },
      shared: sharedDependencies,
      dts: false,
    }),
  ],
  build: sharedBuildOptions,
  server: {
    port: 3001,
    strictPort: true,
    origin: dashboardUrl,
  },
  preview: {
    port: 3001,
    strictPort: true,
  },
})