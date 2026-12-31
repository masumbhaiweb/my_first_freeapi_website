import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['sb-6c8u5yj4p7z0.vercel.run', 'sb-23ofhwektsnx.vercel.run'],
  },
})
