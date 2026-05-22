---
title: Markdown 样式测试 & 长文阅读体验
published: 2026-05-22
description: 这是一篇测试文章，用于验证博客的各种 Markdown 样式渲染效果，同时提供足够长的内容来测试阅读进度条和回到顶部按钮。
image: ""
tags: [Test, Style]
category: Test
draft: false
lang: zh_CN
---

## 引言

本文用于测试博客的各类样式渲染，包括标题层级、代码块、列表、引用、表格、数学公式等。文章足够长，方便测试**阅读进度条**和**回到顶部按钮**。

---

## 文本样式

这是一段普通文本。**这是粗体文字**，*这是斜体文字*，~~这是删除线~~，`这是行内代码`，[这是一个链接](#)，这是一段带有上下标的文字 H<sub>2</sub>O 和 X<sup>2</sup>。

> 这是一段引用文字。引用可以很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长。

---

## 标题层级

### 三级标题

#### 四级标题

##### 五级标题

###### 六级标题

---

## 代码块

### JavaScript

```javascript
// 快速排序实现
function quickSort(arr) {
  if (arr.length <= 1) return arr;
  
  const pivot = arr[Math.floor(arr.length / 2)];
  const left = arr.filter(x => x < pivot);
  const middle = arr.filter(x => x === pivot);
  const right = arr.filter(x => x > pivot);
  
  return [...quickSort(left), ...middle, ...quickSort(right)];
}

const unsorted = [3, 7, 8, 5, 2, 1, 9, 5, 4];
console.log(quickSort(unsorted)); // [1, 2, 3, 4, 5, 5, 7, 8, 9]
```

### TypeScript

```typescript
interface BlogPost {
  title: string;
  published: Date;
  tags: string[];
  category: string;
  content: string;
}

async function fetchPosts(): Promise<BlogPost[]> {
  const response = await fetch('/api/posts');
  if (!response.ok) {
    throw new Error(`Failed to fetch posts: ${response.statusText}`);
  }
  return response.json();
}
```

### Python

```python
from dataclasses import dataclass
from typing import List, Optional

@dataclass
class Post:
    title: str
    published: str
    tags: List[str]
    category: str
    description: Optional[str] = None

    def is_published(self) -> bool:
        from datetime import datetime
        pub_date = datetime.strptime(self.published, "%Y-%m-%d")
        return pub_date <= datetime.now()

posts = [
    Post("Hello World", "2026-05-21", ["Life"], "Life"),
    Post("Style Test", "2026-05-22", ["Test"], "Test"),
]
```

### Shell

```bash
# 部署脚本
pnpm build && pm2 restart blog

# 查看日志
pm2 logs blog --lines 50

# 检查状态
curl -s http://localhost:4321 | grep '<title>'
```

---

## 列表

### 无序列表

- 第一条：这是一个比较长的列表项，用来测试换行效果和行高是否合适
- 第二条：前端开发涉及的技术栈非常广泛
  - HTML / CSS / JavaScript 基础三件套
  - React / Vue / Svelte 等现代框架
    - 状态管理：Redux / Zustand / Pinia
    - 路由管理：React Router / Vue Router
  - Node.js / Deno / Bun 等服务端运行时
- 第三条：CSS 框架和工具
  - Tailwind CSS
  - UnoCSS
  - Panda CSS
- 第四条：构建工具
  - Vite
  - Turbopack
  - esbuild

### 有序列表

1. 第一步：安装依赖 `pnpm install`
2. 第二步：修改配置文件 `src/config.ts`
3. 第三步：创建文章 `pnpm new-post my-post`
4. 第四步：构建项目 `pnpm build`
5. 第五步：部署上线

### 任务列表

- [x] 完成博客模板搭建
- [x] 配置域名和 HTTPS
- [x] 添加阅读进度条
- [ ] 优化移动端体验
- [ ] 添加评论系统
- [ ] 编写更多文章

---

## 表格

| 方案 | 框架 | Stars | 适用场景 |
|------|------|-------|---------|
| Fuwari | Astro | 4,580 | 内容博客 |
| Nim | Next.js | 724 | 个人主页 + 博客 |
| Tailwind Starter | Next.js | 10,475 | 功能全面的博客 |
| Astro Paper | Astro | 4,650 | 轻量极简博客 |
| Hexo | Hexo | 39,000+ | 传统静态博客 |

---

## 提示框

:::note
这是一条普通提示信息，用于补充说明某些内容。
:::

:::tip
这是一条小技巧，可以帮助读者更高效地完成某件事。
:::

:::important
这是重要信息，读者应该特别注意这部分内容。
:::

:::caution
这是注意事项，提醒读者可能存在风险或需要留意的地方。
:::

:::warning
这是警告信息，表示如果不注意可能会导致问题。
:::

---

## 数学公式

行内公式：$E = mc^2$

块级公式：

$$
\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}
$$

另一个常用公式：

$$
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}
$$

---

## 总结

如果你能看到这篇文章的完整样式，并且：

1. **阅读进度条** — 页面顶部有一条蓝色细线随滚动增长
2. **回到顶部按钮** — 右下角有一个向上箭头的圆形按钮
3. **代码高亮** — 代码块有深色背景和语法高亮
4. **提示框** — 各种颜色的提示框正常显示
5. **表格** — 表格样式清晰美观
6. **数学公式** — KaTeX 公式渲染正常

那么博客的样式功能就基本正常了。感谢阅读！
