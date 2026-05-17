import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'
import { sharedDependencies, sharedBuildOptions } from '../../vite.base.config'

const usersUrl = process.env.VITE_APP_URL || 'http://localhost:3002'

export default defineConfig({
  base: usersUrl,
  plugins: [
    react(),
    federation({
      name: 'remoteUsers',
      filename: 'remoteEntry.js',
      manifest: true,
      exposes: {
        './routes': './src/routes',
      },
      shared: sharedDependencies,
      dts: false,
    }),
  ],
  build: sharedBuildOptions,
  server: {
    port: 3002,
    strictPort: true,
    origin: usersUrl,
  },
  preview: {
    port: 3002,
    strictPort: true,
  },
})