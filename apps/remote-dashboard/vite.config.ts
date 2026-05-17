import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'
import { sharedDependencies, sharedBuildOptions } from '../../vite.base.config'

export default defineConfig({
  base: 'http://localhost:3001',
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
    origin: 'http://localhost:3001',
  },
  preview: {
    port: 3001,
    strictPort: true,
  },
})