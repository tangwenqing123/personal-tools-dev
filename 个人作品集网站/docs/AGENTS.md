# 个人作品集网站 开发指令

## 1. 项目概述

使用 React + TypeScript + Vite + Tailwind CSS 开发的个人作品集网站，采用多页面路由架构，包含首页、关于我、项目展示和联系方式四个主要页面。

## 2. 开发规范

### 2.1 代码规范

- **组件风格**: 使用函数式组件 + Hooks
- **状态管理**: 使用 useState、useEffect、useRef 等 React Hooks
- **路由管理**: 使用 React Router 6 进行页面路由
- **动画效果**: 使用 Framer Motion 实现滚动触发动画和过渡效果
- **样式编写**: 使用 Tailwind CSS 原子化类名
- **类型定义**: 使用 TypeScript 严格模式，所有变量和函数必须有类型声明

### 2.2 文件命名规范

| 文件类型 | 命名规则 | 示例 |
|----------|----------|------|
| 组件文件 | PascalCase | Header.tsx |
| 页面文件 | PascalCase + Page 后缀 | HomePage.tsx |
| 数据文件 | snake_case | projects.ts |
| Hooks文件 | use + PascalCase | useScrollAnimation.ts |
| 类型文件 | index.ts | types/index.ts |

### 2.3 代码注释规范

- 组件注释：使用 JSDoc 格式描述组件功能和属性
- 复杂逻辑：添加必要的注释说明实现思路
- 导出模块：使用 `export default` 和 `export` 明确导出

---

## 3. 设计要求

### 3.1 主题规范

- **背景色**: `#0a0a0a`（深黑色）
- **文字色**: `#ffffff`（白色）
- **次要文字**: `#9ca3af`（灰色）
- **强调色**: 使用渐变色 `#6366f1` → `#a855f7` → `#ec4899`
- **边框色**: `#1f2937`（深灰色）

### 3.2 布局规范

- **容器宽度**: 最大宽度 1280px，居中对齐
- **间距系统**: 使用 Tailwind 预设间距（8px 为基础单位）
- **响应式断点**: sm(640px)、md(768px)、lg(1024px)、xl(1280px)

### 3.3 动画规范

- **入场动画**: 元素进入视口时触发
- **滚动动画**: 使用 Framer Motion 的 `useScroll` 和 `useInView`
- **过渡效果**: 所有状态切换使用平滑过渡
- **按钮悬停**: 缩放 + 颜色变化

---

## 4. 核心组件开发指南

### 4.1 Header组件

**功能**: 固定顶部导航栏
- 包含 Logo 和导航链接
- 滚动时背景模糊效果
- 移动端响应式菜单

```tsx
// 组件结构示例
<Header>
  <Logo />
  <NavLinks />
  <MobileMenu />
</Header>
```

### 4.2 Hero组件（首页）

**功能**: 首屏展示区域
- 大标题 + 副标题
- 个人头像（圆形）
- 简介文字
- 滚动触发动画

### 4.3 AboutPage（关于我页面）

**功能**: 个人信息展示
- 个人介绍段落
- 技能列表（分类展示）
- 技能熟练度进度条
- 教育/工作经历

### 4.4 ProjectsPage（项目展示页面）

**功能**: 时间线形式展示项目
- 垂直时间线布局
- 项目卡片包含：名称、描述、技术栈、链接
- 按时间倒序排列
- 悬停展开效果

### 4.5 ContactPage（联系方式页面）

**功能**: 联系信息和表单
- 联系方式列表（邮箱、GitHub、社交媒体）
- 消息提交表单
- 表单验证
- 提交反馈提示

---

## 5. 数据管理

### 5.1 数据文件位置

```
src/
└── data/
    ├── projects.ts   # 项目数据
    └── skills.ts     # 技能数据
```

### 5.2 数据格式规范

**项目数据**:
```typescript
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
```

**技能数据**:
```typescript
export interface Skill {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'devops';
  level: number; // 0-100
}
```

---

## 6. 开发流程

### 6.1 开发步骤

1. **初始化项目**: 使用 Vite 创建 React + TypeScript 项目
2. **安装依赖**: Tailwind CSS、React Router、Framer Motion、Lucide React
3. **配置 Tailwind**: 创建 tailwind.config.js 和 postcss.config.js
4. **创建目录结构**: components、pages、data、types、hooks
5. **实现核心组件**: Header、Footer、各页面组件
6. **添加动画效果**: 使用 Framer Motion 实现滚动动画
7. **测试验证**: 功能测试、响应式测试

### 6.2 分支管理

- `main`: 主分支，稳定版本
- `develop`: 开发分支，日常开发
- `feature/*`: 功能分支，新功能开发
- `fix/*`: 修复分支，Bug修复

---

## 7. 注意事项

### 7.1 性能优化

- 图片使用懒加载（`loading="lazy"`）
- 组件按需导入
- 使用 React.memo 优化重复渲染
- 避免不必要的 useEffect 触发

### 7.2 可访问性

- 添加合适的 aria-label
- 确保颜色对比度达标
- 支持键盘导航
- 语义化 HTML 标签

### 7.3 浏览器兼容性

- 支持现代浏览器（Chrome、Firefox、Safari、Edge）
- 使用 Tailwind CSS 的自动前缀功能
- 避免使用实验性 API

### 7.4 安全注意事项

- 表单输入进行验证和过滤
- 外部链接添加 `rel="noopener noreferrer"`
- 避免使用 `dangerouslySetInnerHTML`
- 敏感信息不硬编码

---

## 8. 部署指南

### 8.1 构建命令

```bash
npm run build   # 生产构建
npm run dev     # 开发服务器
npm run preview # 预览构建结果
```

### 8.2 部署平台

推荐使用以下平台之一：
- **Vercel**: 自动部署，配置简单
- **Netlify**: 支持静态站点部署
- **GitHub Pages**: 免费静态托管

### 8.3 环境变量

如有需要，可在 `.env` 文件中配置：
```env
VITE_APP_NAME=个人作品集
VITE_APP_URL=https://example.com
```