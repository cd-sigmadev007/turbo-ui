import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import viteReact from '@vitejs/plugin-react'
import { readFileSync } from 'fs'

const packageJson = JSON.parse(
    readFileSync(resolve(__dirname, './package.json'), 'utf-8')
)

export default defineConfig({
    plugins: [viteReact()],
    build: {
        lib: {
            entry: resolve(__dirname, 'src/index.ts'),
            name: 'TurboUI',
            formats: ['es', 'cjs'],
            fileName: (format) => {
                if (format === 'es') return 'index.esm.js'
                if (format === 'cjs') return 'index.js'
                return `index.${format}.js`
            },
        },
        rollupOptions: {
            external: [
                'react',
                'react-dom',
                'react/jsx-runtime',
                ...Object.keys(packageJson.peerDependencies || {}),
                ...Object.keys(packageJson.dependencies || {}),
            ],
            output: {
                globals: {
                    react: 'React',
                    'react-dom': 'ReactDOM',
                },
            },
        },
        cssCodeSplit: false,
        sourcemap: true,
        minify: 'esbuild',
    },
    resolve: {
        alias: {
            '@': resolve(__dirname, './src'),
        },
    },
})