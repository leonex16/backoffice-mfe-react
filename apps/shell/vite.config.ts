import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { federation } from '@module-federation/vite'
import { sharedDependencies, sharedBuildOptions } from '../../vite.base.config'

const remoteDashboardUrl = process.env.VITE_REMOTE_DASHBOARD_URL || 'http://localhost:3001'
const remoteUsersUrl = process.env.VITE_REMOTE_USERS_URL || 'http://localhost:3002'

export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    federation({
      name: 'shell',
      remotes: {
        remoteDashboard: `remoteDashboard@${remoteDashboardUrl}/mf-manifest.json`,
        remoteUsers: `remoteUsers@${remoteUsersUrl}/mf-manifest.json`,
      },
      shared: sharedDependencies,
      dts: false,
    }),
  ],
  build: sharedBuildOptions,
  server: {
    port: 3000,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  preview: {
    port: 3000,
    strictPort: true,
  },
})
