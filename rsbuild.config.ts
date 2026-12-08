import { defineConfig } from '@rsbuild/core'
import { pluginReact } from '@rsbuild/plugin-react'
import { pluginTailwindcss } from '@rsbuild/plugin-tailwindcss'
import { tanstackStart } from '@tanstack/react-start/plugin/rsbuild'

export default defineConfig({
  server: {
    port: 3000,
    proxy: {
      '/api': { target: 'https://junaraba.tech', changeOrigin: true },
    },
  },
  plugins: [pluginReact(), pluginTailwindcss(), tanstackStart()],
})
