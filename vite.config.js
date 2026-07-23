import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  // GitHub Pages 子路径部署时改为仓库名，如 '/ledo-website/'
  base: '/Art.Ledo/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // 大于此阈值的资源单独输出（避免图片内联到 JS）
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        // 代码分割：将 Vue 等大库单独打包
        manualChunks: {
          vue: ['vue'],
        },
      },
    },
  },
})
