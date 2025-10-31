import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repoName = 'terminal-portfolio';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: `/${repoName}/`
})
