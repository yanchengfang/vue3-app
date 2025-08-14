import { defineConfig } from 'vite'
import path from 'path'
import vue from '@vitejs/plugin-vue'
import vueJsx from "@vitejs/plugin-vue-jsx"

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueJsx()],
  server: {
    host: '0.0.0.0',
    port: 5000,
    proxy: {
      // 代理规则1：匹配以 /api 开头的请求
      '/api': {
        target: 'http://101.200.96.14:4000', // 后端接口的域名
        changeOrigin: true, // 修改请求头中的 Origin 为目标域名
        rewrite: (path) => path.replace(/^\/api/, ''), // 移除路径中的 /api
        // secure: false, // 如果后端是 HTTP，需设置为 false（HTTPS 默认验证证书）
      },

      // 代理规则2：匹配以 /uploads 开头的请求
      '/uploads': {
        target: 'http://static.example.com',
        changeOrigin: true,
      }
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src/')
    }
  }
})
