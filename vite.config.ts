/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Libraries that rarely change get their own files, so a content update only re-downloads the app's own code.
// entriesAware keeps the parts of motion it loads on demand (layout, drag) in their own files instead of up front.
const vendorChunks = {
  groups: [
    { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
    { name: 'motion', test: /node_modules[\\/](motion|motion-dom|motion-utils|framer-motion)[\\/]/, entriesAware: true },
  ],
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  // 5173 falls inside a Windows reserved port range (Hyper-V/WSL) on some machines.
  server: { port: 4321 },
  build: isSsrBuild ? {} : { rolldownOptions: { output: { codeSplitting: vendorChunks } } },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}', 'scripts/**/*.test.mjs'],
  },
}))
