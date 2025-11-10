import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  root: '.', // ensures Vite serves from the project root
  publicDir: 'public',
  server: {
    port: 5173,
  },
})