# Vue 3 计算器

基于 Vue 3 Composition API 的简单计算器应用。

## 功能特性

- 基本四则运算（加、减、乘、除）
- 小数运算支持
- 连续运算支持
- 清除功能
- 响应式设计

## 技术栈

- Vue 3 (Composition API)
- Vite
- Playwright (测试)

## 安装与运行

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建生产版本
npm run build

# 运行测试
npm test
```

## 项目结构

```
vue-calculator/
├── public/          # 静态资源
├── src/             # 源代码
│   ├── App.vue      # 根组件
│   ├── Calculator.vue  # 计算器组件
│   └── main.js      # 入口文件
├── tests/           # 测试文件
├── index.html       # HTML 模板
├── package.json     # 项目配置
└── vite.config.js   # Vite 配置
```