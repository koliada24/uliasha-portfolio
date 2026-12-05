import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Path the site is served from. GitHub Pages serves a project site from
  // /<repo-name>/; the deploy workflow passes it in as BASE_PATH.
  base: process.env.BASE_PATH || '/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
