import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Determine base path:
// - When deploying to Vercel the environment variable VERCEL=true is set, so use '/'
// - Otherwise (e.g. GitHub Pages) use the repository subpath set previously
const basePath = process.env.VERCEL ? '/' : '/ReusableComponents-Buttons-Cards-Models-Toasts-Inputs-/'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: basePath,
  server: {
    port: 1234,
    open: true
  }
})
