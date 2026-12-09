import solid from '@solidjs/vite-plugin'
import { defineConfig } from 'vite'

export default defineConfig({
  resolve: {
    // 开发服务和生产构建共用 tsconfig.app.json 中的路径映射。
    tsconfigPaths: true,
  },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [solid()],
})
