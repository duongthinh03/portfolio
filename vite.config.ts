import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Deploy ở root (Vercel) → base mặc định '/'. Nếu chuyển sang GitHub Pages
// project site thì đổi thành base: '/portfolio/'.
export default defineConfig({
  plugins: [vue()],
})
