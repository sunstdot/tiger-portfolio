# Stone Sun · 个人作品集

一个以作品为首页的个人作品集。品牌从「重案组之虎」收敛为更直接的 **Stone Sun**，主张是「把想法，做成产品。」

线上地址（部署后）：<https://sunstdot.github.io/tiger-portfolio/>

## 技术栈

- **React 19 + TypeScript**：组件化组织页面与交互
- **Vite 7**：开发服务器与生产构建，自动处理 GitHub Pages 的 base 路径
- **手写 CSS**：设计变量集中在 `src/styles/global.css`，没有引入 UI 框架
- **GitHub Actions**：推送到 `main` 后自动构建并部署到 GitHub Pages

页面包含：带编号的模块分隔栏、作品轮播、截图灯箱（键盘 / 滑动操作）、作品分类筛选、纵向笔记归档、响应式布局、减少动效偏好支持。

## 本地开发

要求 Node.js >= 22.12，包管理器使用 pnpm。

```sh
pnpm install
pnpm dev
```

打开终端里提示的地址（默认 `http://localhost:5173`）。

常用命令：

```sh
pnpm dev        # 本地开发
pnpm build      # 类型检查 + 生产构建
pnpm preview    # 预览构建产物
pnpm typecheck  # 只跑 TypeScript 检查
pnpm lint       # ESLint
```

## 项目结构

```text
.
├─ src/
│  ├─ assets/projects/        作品截图
│  ├─ components/             页面组件
│  │  ├─ Header.tsx
│  │  ├─ Hero.tsx
│  │  ├─ SectionBar.tsx       模块顶部的编号分隔栏
│  │  ├─ Works.tsx            作品筛选
│  │  ├─ ProjectCard.tsx
│  │  ├─ Carousel.tsx         截图轮播
│  │  ├─ Lightbox.tsx         大图预览
│  │  ├─ Notes.tsx
│  │  ├─ About.tsx
│  │  ├─ Contact.tsx
│  │  └─ Footer.tsx
│  ├─ data/projects.ts        作品内容与截图配置
│  ├─ data/notes.ts           笔记条目与分类
│  ├─ styles/global.css       设计变量、布局与响应式
│  ├─ App.tsx
│  └─ main.tsx
├─ public/                    favicon、OG 分享图、.nojekyll
├─ .github/workflows/deploy.yml
└─ vite.config.ts
```

## 修改内容

**作品条目**都在 `src/data/projects.ts`。每个项目包含标题、分类、状态、简介、功能点、链接和截图数组。新增作品时：

1. 把截图放进 `src/assets/projects/`；
2. 在 `projects.ts` 顶部 import 图片，加入对应项目的 `slides`；
3. 用 `visual` 指定展示形态：`desktop`（桌面网页）、`phone`（手机）或 `web`（宽屏网页）；
4. 分类筛选会自动读取 `category` 与 `filters`，编号 `index` 需要手动顺延。

**笔记条目**都在 `src/data/notes.ts`。列表是纵向排列的，新增一条笔记就在数组最上面加一个对象：

```ts
{
  id: 'unique-id',
  kind: 'ai',              // 'ai' 或 'blog'
  kindLabel: 'AI 学习',
  title: '文章标题',
  summary: '一两句话摘要',
  status: 'published',     // 或 'draft'
  statusLabel: '已发布',
  date: '2026.12',
  href: 'https://...',     // 可选，有链接时标题可点击
}
```

分类筛选和计数会自动更新。内容少的时候列表就短，写多了会自然向下延伸；如果以后条目很多，可以在 `Notes.tsx` 里加分页或按年份分组。

**文案**：首页标题与简介在 `Hero.tsx`，关于页在 `About.tsx`，联系页在 `Contact.tsx`。

**模块边界**：每个主要模块以 `SectionBar` 的编号栏 + 横线开始，模块之间用暖纸色 / 暖灰底交替；编号栏在滚动时会吸附在页头下方，当前所在模块始终可见。颜色在 `global.css` 的 `:root` 中调整：`--paper` 是纸色，`--band` 是交替模块的底色。

**视觉**：颜色、字体、间距、容器宽度等都在 `global.css` 顶部的 `:root` 变量里。主色是暖纸色 `#f2efe7` + 墨色 `#171916`，模块交替底色是 `#ebe5d8`，强调色是朱红 `#b83a22`（深色区块使用 `#d9765b`）。

## 部署到 GitHub Pages

仓库已经包含 `.github/workflows/deploy.yml`，使用 GitHub 官方的 Pages Actions 部署。

1. 把代码推到 `main` 分支；
2. 打开仓库 **Settings → Pages**；
3. 在 **Build and deployment → Source** 选择 **GitHub Actions**；
4. 之后每次推送到 `main`，Actions 会自动构建并发布。

部署工作流会尝试通过 API 自动把 Pages source 切到 **GitHub Actions**。如果仓库权限不允许，这一步会失败但不影响构建；这时仍需要在 Settings → Pages 手动选择一次。页面偶尔显示成源码入口（`/src/main.tsx` 404），通常就是 Pages 还在用「Deploy from a branch」的旧构建。

首次部署完成后，地址是：

```text
https://<用户名>.github.io/<仓库名>/
```

当前仓库是 `sunstdot/tiger-portfolio`，对应：

```text
https://sunstdot.github.io/tiger-portfolio/
```

### 关于 base 路径

`vite.config.ts` 会根据 Actions 提供的 `GITHUB_REPOSITORY` 自动推导 base：

- 项目仓库 → `/<仓库名>/`
- 用户主页仓库 `<用户名>.github.io` → `/`
- 本地开发 → `/`

所以**仓库改名后不需要手动改路径**，部署地址会自动跟着变。

若使用自定义域名，在 workflow 的 Build 步骤加环境变量 `VITE_BASE: /`，并把域名写入 `public/CNAME`。

无论改仓库名还是换自定义域名，都需要同步 `index.html` 里的 `canonical`、`og:url`、`og:image` / `twitter:image` 绝对地址，否则分享卡片仍指向旧地址。

### 本地验证生产构建

```sh
pnpm build
pnpm preview
```

模拟 GitHub Pages 子路径构建：

```sh
GITHUB_REPOSITORY=sunstdot/tiger-portfolio pnpm build
GITHUB_REPOSITORY=sunstdot/tiger-portfolio pnpm preview
```

## 设计与命名

- **品牌**：Stone Sun，取自英文名；中文语境下保留「石」的印记（印章元素）。
- **主张**：把想法，做成产品。
- **旧名**：「重案组之虎」来自《逃学威龙》里吴孟达的角色。它现在只作为一句彩蛋留在「关于」页，不再作为站点名。如果想彻底去掉，删掉 `About.tsx` 里的 `.about-alias` 段落即可。
- **视觉**：编辑设计风格，宋体大标题 + 等宽小标签 + 暖纸背景 + 朱红点缀；每个模块用编号栏和深色横线明确分段。

如果希望线上 URL 也去掉 `tiger`，可以在 GitHub 仓库 **Settings → General → Repository name** 把仓库改成 `stone-sun`、`portfolio` 等名字。`vite.config.ts` 会自动适配新的 base，只需同步 `index.html` 里的绝对链接。

## 作品与版权

作品截图仅用于个人作品展示，版权归各自产品所有。页面不接入统计脚本，也不使用 Cookie。

## 字体

页面使用系统字体：中文标题优先 Songti SC / Noto Serif SC，正文使用 PingFang SC / Microsoft YaHei 等系统无衬线字体，不依赖外部字体 CDN。
