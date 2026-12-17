import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// "base" debe coincidir con el nombre del repositorio en GitHub Pages:
// https://alonsocortes.github.io/COSA/
export default defineConfig({
  plugins: [react()],
  base: '/COSA/',
})
