import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' 让打包后的文件在 GitHub Pages 子路径下也能打开
export default defineConfig({
  plugins: [react()],
  base: './',
})
