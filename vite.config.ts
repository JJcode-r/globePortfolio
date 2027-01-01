import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
     tailwindcss(),
  ],
  build: {
    rollupOptions: {
      output: {
        // Split out the heaviest, rarely-changing library so the app's
        // own code isn't re-downloaded whenever it updates.
        manualChunks: {
          'framer-motion': ['framer-motion'],
        },
      },
    },
  },
})
