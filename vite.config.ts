import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import path from 'node:path'
import basicSsl from '@vitejs/plugin-basic-ssl'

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
        tailwindcss(),
        basicSsl({
            /** name of certification */
            name: 'localhost',
            /** custom trust domains */
            domains: ['localhost'],
            /** custom certification directory */
            certDir: '/Users/.../.devServer/cert',
        }),
    ],
    resolve: {
        alias: {
            // oxlint-disable-next-line no-undef
            '@': path.resolve(__dirname, './src'),
        },
    },
})
