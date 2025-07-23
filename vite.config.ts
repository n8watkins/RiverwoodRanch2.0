import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  server: {
    allowedHosts: [
      'c77c000835df6c.lhr.life',
      'localhost',
      '127.0.0.1',
      '.lhr.life'
    ]
  }
})