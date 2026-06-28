# 个人作品集网站 技术设计文档

## 1. 技术选型

### 1.1 技术栈

| 分类 | 技术 | 版本 | 选型理由 |
|------|------|------|----------|
| 框架 | React | 18.x | 成熟稳定，生态完善，支持函数式组件和Hooks |
| 语言 | TypeScript | 5.x | 类型安全，提升开发效率和代码质量 |
| 构建工具 | Vite | 6.x | 快速冷启动，热模块替换，构建速度快 |
| 样式 | Tailwind CSS | 3.x | 原子化CSS，快速开发，主题系统完善 |
| 路由 | React Router | 6.x | 官方推荐，支持React 18，API简洁 |
| 动画 | Framer Motion | 10.x | 强大的动画库，支持滚动触发和复杂动画 |
| 图标 | Lucide React | 0.x | 轻量级图标库，支持React组件 |

### 1.2 依赖清单

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "framer-motion": "^10.16.0",
    "lucide-react": "^0.294.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32",
    "tailwindcss": "^3.3.6",
    "typescript": "^5.3.2",
    "vite": "^6.5.0"
  }
}
```

---

## 2. 架构设计

### 2.1 整体架构

```mermaid
graph TB
    A[用户请求] --> B[Vite入口]
    B --> C[main.tsx]
    C --> D[App.tsx]
    D --> E[Router]
    E --> F[Header组件]
    E --> G[页面组件]
    E --> H[Footer组件]
    G --> I[HomePage]
    G --> J[AboutPage]
    G --> K[ProjectsPage]
    G --> L[ContactPage]
```

### 2.2 模块划分

| 模块 | 职责 | 状态 |
|------|------|------|
| components/ | 可复用UI组件 | 开发中 |
| pages/ | 页面级组件 | 开发中 |
| data/ | 静态数据管理 | 开发中 |
| hooks/ | 自定义Hooks | 开发中 |
| utils/ | 工具函数 | 开发中 |
| types/ | TypeScript类型定义 | 开发中 |

### 2.3 目录结构

```
src/
├── components/           # 公共组件
│   ├── Header.tsx        # 顶部导航
│   ├── Footer.tsx        # 底部信息
│   ├── AnimatedSection.tsx  # 滚动触发动画容器
│   └── ...
├── pages/               # 页面组件
│   ├── HomePage.tsx      # 首页
│   ├── AboutPage.tsx     # 关于我
│   ├── ProjectsPage.tsx  # 项目展示
│   └── ContactPage.tsx   # 联系方式
├── data/                # 静态数据
│   ├── projects.ts       # 项目数据
│   └── skills.ts         # 技能数据
├── hooks/               # 自定义Hooks
│   └── useScrollAnimation.ts  # 滚动动画Hook
├── types/               # 类型定义
│   └── index.ts          # 全局类型
├── App.tsx              # 根组件
├── main.tsx             # 入口文件
└── index.css            # 全局样式
```

---

## 3. 接口设计

### 3.1 数据类型定义

```typescript
// types/index.ts

// 项目数据类型
export interface Project {
  id: string;
  name: string;
  description: string;
  image: string;
  technologies: string[];
  link: string;
  github?: string;
  date: string;
  category: 'frontend' | 'backend' | 'fullstack' | 'mobile';
}

// 技能数据类型
export interface Skill {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'devops';
  level: number; // 0-100
}

// 表单数据类型
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
```

### 3.2 路由配置

| 路径 | 组件 | 描述 |
|------|------|------|
| `/` | HomePage | 首页，Hero区域 |
| `/about` | AboutPage | 关于我页面 |
| `/projects` | ProjectsPage | 项目展示页面 |
| `/contact` | ContactPage | 联系方式页面 |

---

## 4. 数据流程

### 4.1 页面渲染流程

```mermaid
sequenceDiagram
    participant User as 用户
    participant Browser as 浏览器
    participant Router as React Router
    participant Page as 页面组件
    participant Data as 数据文件

    User->>Browser: 访问 URL
    Browser->>Router: 路由匹配
    Router->>Page: 渲染对应页面
    Page->>Data: 导入静态数据
    Data-->>Page: 返回数据
    Page->>Page: 渲染组件
    Page-->>Browser: 返回HTML
    Browser-->>User: 显示页面
```

### 4.2 表单提交流程

```mermaid
sequenceDiagram
    participant User as 用户
    participant Form as ContactForm组件
    participant API as 模拟API
    participant Toast as 提示组件

    User->>Form: 填写表单并提交
    Form->>Form: 表单验证
    alt 验证通过
        Form->>API: 发送POST请求
        API-->>Form: 返回成功响应
        Form->>Toast: 显示成功提示
        Form->>Form: 重置表单
    else 验证失败
        Form->>Form: 显示错误提示
    end
```

---

## 5. 关键组件设计

### 5.1 Header组件

| 属性 | 类型 | 说明 |
|------|------|------|
| currentPath | string | 当前路由路径 |
| onNavClick | (path: string) => void | 导航点击回调 |

**功能**:
- 固定定位在顶部
- 滚动时背景模糊效果
- 响应式移动端菜单
- 导航链接高亮当前页面

### 5.2 Hero组件

| 属性 | 类型 | 说明 |
|------|------|------|
| name | string | 姓名 |
| title | string | 职位/头衔 |
| bio | string | 简介 |
| avatar | string | 头像URL |

**功能**:
- 大标题展示
- 头像展示（圆形裁剪）
- 滚动触发入场动画
- 渐变背景效果

### 5.3 Timeline组件（项目时间线）

| 属性 | 类型 | 说明 |
|------|------|------|
| projects | Project[] | 项目列表 |

**功能**:
- 垂直时间线布局
- 按时间倒序排列
- 项目卡片悬停效果
- 技术栈标签展示

### 5.4 ContactForm组件

| 属性 | 类型 | 说明 |
|------|------|------|
| onSubmit | (data: ContactFormData) => void | 表单提交回调 |

**功能**:
- 表单验证（必填、邮箱格式）
- 提交loading状态
- 错误提示显示
- 成功提交反馈

---

## 6. 样式设计

### 6.1 Tailwind配置

```typescript
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark': '#0a0a0a',
        'dark-secondary': '#1a1a1a',
        'dark-card': '#1f1f1f',
        'accent-start': '#6366f1',
        'accent-middle': '#a855f7',
        'accent-end': '#ec4899',
      },
      backgroundImage: {
        'gradient-accent': 'linear-gradient(135deg, #6366f1, #a855f7, #ec4899)',
        'gradient-text': 'linear-gradient(90deg, #6366f1, #a855f7, #ec4899)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'slide-left': 'slideLeft 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
```

### 6.2 全局样式

```css
/* src/index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background-color: #0a0a0a;
  color: #ffffff;
  line-height: 1.6;
}

/* 自定义滚动条 */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #1a1a1a;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(135deg, #6366f1, #a855f7);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(135deg, #818cf8, #c084fc);
}
```

---

## 7. 部署与集成

### 7.1 构建命令

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0"
  }
}
```

### 7.2 部署方案

| 平台 | 说明 |
|------|------|
| Vercel | 推荐，自动部署，支持SSR |
| Netlify | 支持静态部署，配置简单 |
| GitHub Pages | 免费，适合静态站点 |

---

## 8. 安全考虑

### 8.1 注意事项

| 风险点 | 描述 | 解决方案 |
|--------|------|----------|
| XSS攻击 | 用户输入可能包含恶意脚本 | 使用React内置的XSS防护，避免dangerouslySetInnerHTML |
| 表单验证 | 恶意用户可能提交非法数据 | 前端验证+后端验证（如有） |
| 图片安全 | 外部图片可能存在安全风险 | 使用可信CDN或本地图片 |
| 链接安全 | 外部链接可能指向恶意网站 | 对外部链接添加rel="noopener noreferrer" |

---

## 9. 性能优化

| 优化点 | 措施 |
|--------|------|
| 图片懒加载 | 使用loading="lazy"属性 |
| 代码分割 | React Router动态导入 |
| 缓存策略 | Vite构建优化，静态资源哈希 |
| 减少重绘 | 使用CSS will-change属性 |
| 预加载关键资源 | 使用<link rel="preload"> |