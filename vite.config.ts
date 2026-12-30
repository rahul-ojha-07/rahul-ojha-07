import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import { imagetools } from 'vite-imagetools'

export default defineConfig(({ isSsrBuild }) => ({
  appType: 'mpa',
  plugins: [vue(), imagetools()],
  build: { copyPublicDir: !isSsrBuild },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
}))
