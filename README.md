# Deomo Admin

基于 React、TypeScript 和 Vite 的后台管理系统前端。

## 常用命令

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## 当前功能

- 后台管理布局：左侧导航、顶部搜索、个人入口
- 工作台概览：核心指标、交易趋势、待办任务
- 用户管理：状态筛选、数据表格、行操作入口
- 基础工程结构：接口层、服务层、组件层、页面层、样式变量

## 目录结构

```text
src/
  api/          基础请求封装
  assets/       静态资源
  components/   通用组件
  config/       环境与运行配置
  constants/    常量
  features/     业务功能模块
  hooks/        通用 Hooks
  layouts/      页面布局
  lib/          浏览器能力或第三方封装
  pages/        页面
  routes/       路由入口
  services/     业务服务
  store/        全局状态
  styles/       全局样式、变量、重置
  types/        通用类型
  utils/        通用工具函数
```

## 开发约定

- 使用 `@/` 指向 `src/`。
- 页面级代码放在 `pages/`，跨页面复用组件放在 `components/`。
- 请求基础能力放在 `api/`，具体业务接口放在 `services/`。
- 全局样式只放基础变量、重置和通用规则，页面样式靠近页面文件维护。
