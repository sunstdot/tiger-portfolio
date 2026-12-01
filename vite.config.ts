import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * GitHub Pages 会把项目站点部署在 https://<user>.github.io/<repo>/ 下。
 * 这里根据 Actions 提供的仓库名自动推导 base：
 * - 项目仓库 → /<repo>/
 * - 用户主页仓库 <user>.github.io → /
 * - 本地开发 / 自定义域名 → /（也可用 VITE_BASE 覆盖）
 */
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1]
const isUserSite = repository?.endsWith('.github.io')
const base =
  process.env.VITE_BASE ??
  (repository ? (isUserSite ? '/' : `/${repository}/`) : '/')

export default defineConfig({
  base,
  plugins: [react()],
})
