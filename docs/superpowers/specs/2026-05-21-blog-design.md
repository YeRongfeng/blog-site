# 个人博客 — 设计文档

**日期**：2026-05-21
**状态**：已确认

---

## 1. 目标

创建一个美观的个人博客网站，用于发表技术文章和生活随笔，通过 Caddy 反代到外部域名。

## 2. 技术选型

- **模板**：[saicaca/fuwari](https://github.com/saicaca/fuwari) (Astro + Tailwind CSS, 4,580 stars)
- **框架**：Astro（静态站点生成器）
- **样式**：Tailwind CSS
- **内容**：Markdown/MDX，存放在 `src/content/` 目录
- **搜索**：Pagefind（Fuwari 内置）
- **评论**：Giscus（可选启用）

## 3. 架构

```
用户请求 → Cloudflare DNS → VPS → Caddy (HTTPS) → Astro 静态服务 (PM2)
                                                      ↓
                                               npm run build 输出
                                               (dist/ 目录)
```

- Caddy 负责 HTTPS 自动续期和反向代理
- PM2 管理 `npm run preview` 进程（或 Caddy 直接托管 dist/ 静态文件）
- 构建命令：`npm run build`，输出到 `dist/`

## 4. 需要自定义的配置

| 项目 | 说明 |
|------|------|
| 站点名称 | 标题、描述、favicon |
| 个人信息 | 头像、简介、社交链接（GitHub、Twitter 等） |
| 主题色 | Fuwari 的 `accentColor` 配置 |
| Banner | 首页顶部 banner 图片 |
| 导航 | 顶部菜单项（Blog / Tags / About） |
| 评论 | Giscus 或保持关闭 |
| SEO | title、description、OG 图片 |

## 5. 内容结构

```
src/content/
├── posts/          # 文章（Markdown/MDX）
│   ├── 2026-05-21-hello-world.md
│   └── ...
├── about.md        # 关于页面
└── projects.md     # 项目页面（可选）
```

## 6. 部署步骤概要

1. `git clone` fuwari 到 `/workspace/projects/website/blog-site`
2. `npm install` 安装依赖
3. 修改配置文件（站点信息、主题色等）
4. `npm run build` 构建
5. 配置 Caddy 反代到本地端口
6. 配置 PM2 管理进程
7. 配置 Cloudflare DNS 指到 VPS 公网 IP

## 7. 不做的事

- 不需要 CMS/后台管理
- 不需要用户登录/注册
- 不需要数据库
- 不需要多语言（i18n）
- 不需要 newsletter 订阅
