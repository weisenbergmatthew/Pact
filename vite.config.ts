import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // allow the preview server to be reached through a tunnel (e.g. trycloudflare.com)
  preview: {
    allowedHosts: true,
  },
})
