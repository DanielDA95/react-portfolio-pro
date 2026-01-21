import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        // Esto silencia las advertencias de "legacy" y "import"
        silenceDeprecations: ['legacy-js-api', 'import'],
      },
    },
  },
})