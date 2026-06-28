import type { Note } from '../types/note';

export const sampleNotes: Note[] = [
  {
    id: '1',
    title: 'JavaScript 代码示例',
    content: `# JavaScript 代码示例

这是一个简单的 JavaScript 函数示例：

\`\`\`javascript
function greet(name) {
  console.log(\`Hello, \${name}!\`);
  return \`Welcome to Markdown Notes!\`;
}

const users = ['Alice', 'Bob', 'Charlie'];
users.forEach(user => greet(user));
\`\`\`

## 特性

- 支持实时预览
- 代码语法高亮
- 本地存储持久化

### 快捷键

| 快捷键 | 功能 |
|--------|------|
| Ctrl+B | 加粗选中文本 |
| Ctrl+S | 手动保存提示 |
| Tab | 插入两个空格 |
`,
    updatedAt: Date.now() - 86400000,
  },
  {
    id: '2',
    title: 'Python 入门指南',
    content: `# Python 入门指南

Python 是一种高级、通用型编程语言。

## 基本语法

\`\`\`python
def fibonacci(n):
    """计算斐波那契数列"""
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

# 生成前 10 个斐波那契数
for i in range(10):
    print(fibonacci(i))
\`\`\`

## 数据类型

- **数字类型**: int, float, complex
- **序列类型**: list, tuple, str
- **映射类型**: dict
- **集合类型**: set, frozenset

> 提示：使用 \`type()\` 函数可以查看变量的类型。
`,
    updatedAt: Date.now() - 172800000,
  },
  {
    id: '3',
    title: '项目说明',
    content: `# Markdown 笔记应用

欢迎使用 Markdown 笔记应用！

## 功能介绍

1. **实时预览** - 左侧编辑，右侧实时显示渲染结果
2. **笔记管理** - 创建、编辑、删除笔记
3. **代码高亮** - 支持多种编程语言
4. **本地存储** - 数据自动保存到浏览器

## 支持的语法

- 标题（# 到 ######）
- 粗体和斜体
- 列表（有序和无序）
- 代码块和行内代码
- 表格
- 链接和图片
- 引用

---

*开始记录你的笔记吧！*
`,
    updatedAt: Date.now(),
  },
];
