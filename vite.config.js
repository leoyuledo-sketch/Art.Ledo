import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  // GitHub Pages 子路径部署时改为仓库名，如 '/ledo-website/'
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})
