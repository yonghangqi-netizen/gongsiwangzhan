# 视景数科官网项目

## 当前开发进度

当前阶段已经完成：

- 基于设计图完成官网前端第一版视觉还原
- 按原网站结构完成主要页面的前端实现
- 首页 Banner 已按设计图持续细化，保留沉浸式视觉方向
- 首页与各内页的 Banner 和正文过渡已做弱边界处理，增强沉浸感
- 已从原站提取并复用关键 Banner 资源与主要内容数据
- 已搭建 Node.js 项目骨架，便于后续继续开发接口和数据库

当前阶段尚未完成：

- 后端业务接口
- 数据库设计与落库
- 后台管理系统
- 内容编辑、发布、鉴权、文件上传等功能

## Git 版本信息

- 当前版本号：`v0.1.0`
- 当前阶段备注：官网前端第一阶段已完成，已具备继续开发接口和数据库的基础
- Git 工具版本：`2.50.1.windows.1`

## 已实现页面

- 首页 `/`
- VR全景 `/vr-panorama`
- 数字孪生 `/digital-twin`
- 数字孪生详情 `/digital-twin/:id`
- 新闻资讯 `/news`
- 新闻详情 `/news/:id`
- 关于我们 `/about`

## 技术栈

- 前端：React + Vite + React Router
- 后端骨架：Express
- 运行环境：Node.js

## 当前项目结构

```txt
.
├─ server/                 # Node.js 服务端骨架
├─ src/
│  ├─ components/          # 导航、页脚、卡片、Banner 等公共组件
│  ├─ data/                # 当前静态站点数据
│  ├─ pages/               # 页面级组件
│  └─ styles/              # 全局样式
├─ design/                 # 设计截图参考
├─ dist/                   # 当前前端构建产物
└─ README.md
```

## 关键文件说明

- [src/data/siteData.js](D:\gongsiwangz\src\data\siteData.js)
  当前站点的 Banner、导航、案例、新闻、关于我们等静态数据来源

- [src/pages/HomePage.jsx](D:\gongsiwangz\src\pages\HomePage.jsx)
  首页实现，当前 Banner 已按设计图做多轮调整

- [src/styles/global.css](D:\gongsiwangz\src\styles\global.css)
  全站视觉系统、首屏氛围、页面间过渡和响应式规则

- [server/index.js](D:\gongsiwangz\server\index.js)
  服务端入口，当前用于托管前端构建结果和预留 API 扩展入口

## 本地启动

安装依赖：

```bash
npm install
```

开发模式启动：

```bash
npm run dev
```

默认地址：

- 前端开发服务：`http://localhost:5173`
- 后端服务：`http://localhost:3000`

构建生产版本：

```bash
npm run build
```

生产方式启动：

```bash
npm run start
```

## 热更新开发方式

如果你希望一边改代码，一边实时看前端效果，请直接使用：

```bash
npm run dev
```

这个命令会同时启动：

- Vite 前端开发服务，支持前端热更新
- Node.js 后端开发服务

你在开发时应优先打开：

- `http://localhost:5173`

这里是前端热更新页面。你修改下面这些文件时，浏览器会自动刷新或局部热更新：

- `src/pages/*`
- `src/components/*`
- `src/styles/global.css`
- `src/data/siteData.js`

如果你只想单独看前端热更新，也可以使用：

```bash
npm run dev:web
```

如果你只想单独启动后端开发服务，可以使用：

```bash
npm run dev:api
```

注意：

- `http://localhost:3000` 更适合服务端接口联调
- `npm run build` 只在需要打生产包时使用
- 平时调页面样式和交互，不需要每次打包

## 当前开发原则

当前采取的是“先前端、后接口、再数据库”的推进方式：

1. 先把所有页面效果和视觉结构做完整
2. 再把静态数据替换成接口
3. 最后落数据库和后台管理

这样做的好处是：

- 可以先确认设计图和页面体验
- 避免后端接口反复跟着视觉调整返工
- 后续接 CMS、案例管理、新闻管理会更顺

## 下一阶段建议

建议按下面顺序继续：

1. 明确案例、新闻、关于我们等内容模型
2. 设计数据库表结构
3. 开发 Express 接口
4. 将 `src/data/siteData.js` 中的静态数据替换为接口请求
5. 增加后台管理和内容维护能力

## 当前状态结论

当前仓库已经具备：

- 可运行的官网前端
- 可继续扩展的 Node.js 服务端骨架
- 已整理好的页面内容结构
- 能直接进入接口和数据库开发的基础

当前最适合继续做的工作不是再重搭项目，而是直接进入后端接口与数据模型阶段。
