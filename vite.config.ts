import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // 使用相对路径，适配 Electron 生产环境
  server: {
    port: 5173,
    open: true, // 自动打开浏览器
    host: true, // 允许外部访问
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
