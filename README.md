# 公司内容管理系统

一个基于 React + TypeScript + Ant Design 的现代化公司内容管理系统前端。

## 技术栈

- **React 18** - UI框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Ant Design 5** - UI组件库
- **React Router v6** - 路由管理
- **Zustand** - 状态管理
- **React Query** - 数据获取和缓存
- **Axios** - HTTP客户端
- **TailwindCSS** - 样式工具
- **MSW** - API模拟

## 功能模块

- 📊 数据仪表盘
- 📝 内容管理（文章、新闻）
- 👥 用户管理
- 🏢 公司信息管理
- 📁 分类管理
- 📈 数据统计

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 项目结构

```
src/
├── api/              # API接口定义
├── components/       # 公共组件
├── layouts/          # 布局组件
├── pages/            # 页面组件
├── store/            # 状态管理
├── types/            # TypeScript类型定义
├── utils/            # 工具函数
├── mocks/            # Mock数据
└── styles/           # 全局样式
```

## 默认账号

- 用户名: admin
- 密码: admin123

## 注意事项

当前使用 Mock Service Worker (MSW) 模拟后端接口，所有数据都是模拟数据。
后续接入真实后端时，只需修改 `src/api` 目录下的接口配置即可。
