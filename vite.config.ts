import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig({
    build: {
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('react')) return 'react'
                    if (id.includes('node_modules')) return 'vendor'
                },
            },
        },
    },
    plugins: [
      tanstackRouter({
        autoCodeSplitting: true,
        target: 'react' }
      ),
        react(),
        tailwindcss()
    ],
    resolve: {
        alias: {
            // oxlint-disable-next-line no-undef
            '@': path.resolve(__dirname, './src'),
        },
    },
})
