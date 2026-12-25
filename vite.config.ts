import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { textEditor } from './dev/text-editor/plugin'
import { staticPages } from './dev/static-pages'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), textEditor(), staticPages()],
})
