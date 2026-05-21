# 个人博客搭建 — 实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 基于 Fuwari Astro 博客模板搭建个人博客，完成基础配置并能在本地运行预览。

**Architecture:** Clone Fuwari 模板 → 安装依赖 → 修改站点配置 → 创建示例文章 → 构建验证 → 配置部署（Caddy + PM2）。

**Tech Stack:** Astro, Tailwind CSS, pnpm, PM2, Caddy

---

### Task 1: Clone 模板 & 安装依赖

**Files:**
- 整个项目目录 `/workspace/projects/website/blog-site`

- [ ] **Step 1: Clone Fuwari 仓库**

```bash
cd /workspace/projects/website/blog-site
git clone https://github.com/saicaca/fuwari.git . --depth 1
```

- [ ] **Step 2: 删除原 git 历史，初始化新仓库**

```bash
rm -rf .git && git init && git add -A && git commit -m "init: clone fuwari blog template"
```

- [ ] **Step 3: 安装依赖**

```bash
pnpm install
```

Expected: 无错误完成安装。

- [ ] **Step 4: 验证 dev server 可启动**

```bash
pnpm dev &
sleep 5
curl -s http://localhost:4321 | head -20
kill %1 2>/dev/null
```

Expected: HTTP 200，返回 HTML。

- [ ] **Step 5: 首次构建测试**

```bash
pnpm build
```

Expected: 成功生成 `dist/` 目录。

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "chore: install dependencies and verify build"
```

---

### Task 2: 修改站点配置

**Files:**
- Modify: `src/config.ts`
- Modify: `astro.config.mjs`

- [ ] **Step 1: 编辑 `src/config.ts` — siteConfig**

找到 `siteConfig` 对象，修改以下字段：

```typescript
export const siteConfig: SiteConfig = {
  title: "My Blog",
  subtitle: "Frontend, tools, and life.",
  lang: "zh_CN",
  themeColor: {
    hue: 250,  // 蓝紫色调，默认 250
    fixed: false,
  },
  banner: {
    enable: true,
    src: "assets/images/banner.jpg",
    position: "center",
    credit: {
      enable: false,
      text: "",
      url: ""
    }
  },
  toc: {
    enable: true,
    depth: 3
  },
  favicon: []
}
```

- [ ] **Step 2: 编辑 `src/config.ts` — profileConfig**

找到 `profileConfig` 对象，修改以下字段：

```typescript
export const profileConfig: ProfileConfig = {
  avatar: "assets/images/avatar.png",
  name: "Your Name",
  bio: "Frontend developer & open source enthusiast.",
  links: [
    {
      name: "GitHub",
      icon: "fa6-brands:github",
      url: "https://github.com/your-username",
    },
  ]
}
```

- [ ] **Step 3: 编辑 `src/config.ts` — navBarConfig**

```typescript
export const navBarConfig: NavBarConfig = {
  links: [
    LinkPreset.Home,
    LinkPreset.Archive,
    LinkPreset.About,
  ]
}
```

- [ ] **Step 4: 编辑 `astro.config.mjs` — 修改 site URL**

```javascript
export default defineConfig({
  site: "https://your-domain.com",
  // ... 其余保持不变
});
```

如果是本地开发，暂时不改成真实域名，保持默认或改为 `http://localhost:4321`。

- [ ] **Step 5: 验证配置**

```bash
pnpm dev &
sleep 3
curl -s http://localhost:4321 | grep -o '<title>.*</title>'
kill %1 2>/dev/null
```

Expected: `<title>My Blog</title>`

- [ ] **Step 6: Commit**

```bash
git add src/config.ts astro.config.mjs && git commit -m "feat: configure site title, profile, and nav"
```

---

### Task 3: 清理示例文章 & 创建首篇文章

**Files:**
- Delete: `src/content/posts/` 下所有示例 `.md` 文件（保留目录）
- Create: `src/content/posts/hello-world.md`
- Modify: `src/content/about.md`（如存在）

- [ ] **Step 1: 删除示例文章**

```bash
# 先看看有哪些示例文章
ls src/content/posts/
# 删除所有示例 .md 文件（保留目录结构）
find src/content/posts/ -name "*.md" -delete
```

- [ ] **Step 2: 创建首篇文章**

使用 Fuwari 内置命令：

```bash
pnpm new-post hello-world
```

或手动创建 `src/content/posts/hello-world.md`：

```markdown
---
title: Hello, World
published: 2026-05-21
description: 这是我的第一篇文章。
image: ""
tags: [Life]
category: Life
draft: false
lang: zh_CN
---

## 欢迎

这是我的个人博客，我会在这里分享技术文章和生活随笔。

### 关于我

一名前端开发者，喜欢折腾各种工具，偶尔也会写点别的东西。

感谢你的来访。
```

- [ ] **Step 3: 关于页面**

编辑 `src/content/about.md`（或创建 `src/content/spec/about.md`，根据 Fuwari 的实际路径）：

```markdown
---
title: 关于
published: 2026-05-01
description: 关于我和这个博客
---

## 关于我

一名前端开发者，这个博客记录我的学习和思考。
```

- [ ] **Step 4: 验证文章可访问**

```bash
pnpm dev &
sleep 3
curl -s http://localhost:4321/posts/hello-world/ | grep -o 'Hello, World'
kill %1 2>/dev/null
```

Expected: 匹配到 `Hello, World`。

- [ ] **Step 5: Commit**

```bash
git add src/content/ && git commit -m "feat: add hello-world post and about page"
```

---

### Task 4: 构建 & 配置部署

**Files:**
- Create: `ecosystem.config.cjs`（PM2 配置）
- 检查：Caddy 配置（确认是否需要修改 `/etc/caddy/Caddyfile`）

- [ ] **Step 1: 生产构建**

```bash
pnpm build
ls dist/
```

Expected: `dist/` 目录存在，包含 `index.html` 等静态文件。

- [ ] **Step 2: 创建 PM2 配置**

创建 `ecosystem.config.cjs`：

```javascript
module.exports = {
  apps: [{
    name: "blog",
    script: "pnpm",
    args: "preview --host 0.0.0.0 --port 4321",
    cwd: "/workspace/projects/website/blog-site",
    env: {
      NODE_ENV: "production",
    },
  }],
};
```

- [ ] **Step 3: 启动 PM2**

```bash
pm2 start ecosystem.config.cjs
pm2 save
pm2 status
```

Expected: blog 进程状态为 `online`。

- [ ] **Step 4: 验证服务可用**

```bash
curl -s http://localhost:4321 | head -10
```

Expected: 返回博客首页 HTML。

- [ ] **Step 5: Caddy 反代配置**

检查 `/etc/caddy/Caddyfile`，需要添加（如果还没有的话）：

```caddyfile
your-domain.com {
    reverse_proxy localhost:4321
}
```

然后重载 Caddy：

```bash
caddy reload --config /etc/caddy/Caddyfile
```

> **注意**：域名需要先在 Cloudflare 配置 DNS A 记录指向 VPS 公网 IP。如果域名还没配置好，这一步先跳过，等域名就绪后再做。

- [ ] **Step 6: Commit**

```bash
git add ecosystem.config.cjs && git commit -m "feat: add PM2 config for production deployment"
```

---

### Task 5: 最终验证

- [ ] **Step 1: 本地访问确认**

```bash
curl -s http://localhost:4321 | grep -o '<title>.*</title>'
curl -s http://localhost:4321/posts/hello-world/ | grep -o 'Hello, World'
```

Expected: 首页标题正确，文章页内容正确。

- [ ] **Step 2: 构建产物检查**

```bash
ls -la dist/
du -sh dist/
```

- [ ] **Step 3: 最终构建验证**

```bash
pnpm build
```

Expected: 无错误退出。

- [ ] **Step 4: 添加 `.superpowers/` 到 `.gitignore`**

```bash
echo "" >> .gitignore
echo "# Superpowers brainstorming files" >> .gitignore
echo ".superpowers/" >> .gitignore
git add .gitignore && git commit -m "chore: add .superpowers to .gitignore"
```
