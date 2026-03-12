import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

const keyPath = path.resolve(__dirname, '../../certs/dev/key.pem')
const certPath = path.resolve(__dirname, '../../certs/dev/cert.pem')

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
  cacheDir: './.vite',
  server: {
    ...(fs.existsSync(keyPath) ? {
      https: {
        key: fs.readFileSync(keyPath),
        cert: fs.readFileSync(certPath),
      }
    } : {}),
  },
})