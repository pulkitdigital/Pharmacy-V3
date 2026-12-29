import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Hosting in a sub-folder? Set base to that folder, for example '/pharmacy/'.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
