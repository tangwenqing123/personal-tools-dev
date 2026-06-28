import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    proxy: {
      '/api/weather': {
        target: 'https://devapi.qweather.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/weather/, ''),
        headers: {
          'Referer': 'https://www.qweather.com/',
        },
      },
      '/api/geo': {
        target: 'https://geoapi.qweather.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/geo/, ''),
        headers: {
          'Referer': 'https://www.qweather.com/',
        },
      },
    },
  },
})