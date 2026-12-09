import solid from 'eslint-plugin-solid/configs/v2'
import { defineConfig } from 'oxlint'

export default defineConfig({
  // 跳过检查。
  ignorePatterns: ['tmp/', 'dist/', 'build/', 'coverage/'],
  // 通过 JS 插件接口加载 Solid 的 ESLint 插件。
  jsPlugins: ['eslint-plugin-solid'],
  // v2 预设用 settings 指定 Solid 版本，用 rules 启用对应检查，例如 createEffect 的双参数写法。
  settings: solid.settings,
  rules: solid.rules,
  overrides: [
    {
      files: ['**/*.{ts,tsx,mts,cts}'],
      rules: {
        // 普通 JSX 组件名由 tsc 检查，插件仍可为 <Show> 等内置组件补上导入。
        'solid/jsx-no-undef': ['error', { typescriptEnabled: true }],
        // 保留下方注释以沿用 v2 的命名空间检查，例如提示将 on:click 改为 onClick。
        // 'solid/no-unknown-namespaces': 'off',
      },
    },
  ],
})
