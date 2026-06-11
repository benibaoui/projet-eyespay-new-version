import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const API_PATHS = [
  '/auth', '/portefeuilles', '/users', '/message',
  '/naboopay', '/reunion', '/notification', '/boutiques',
  '/litiges', '/stats', '/avis-client', '/participation',
  '/publication', '/uploads',
]

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    proxy: {
      ...Object.fromEntries(
        API_PATHS.map(p => [p, { target: 'http://localhost:3000', changeOrigin: true }])
      ),
      '/socket.io': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        ws: true,
      },
    },
  },
})
