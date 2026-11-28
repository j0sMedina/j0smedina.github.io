import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the build works both as a user site
// (j0smedina.github.io) and as a project site (/portafolio/).
export default defineConfig({
  plugins: [react()],
  base: './',
})
