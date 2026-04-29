# 凌派信息官网 / CMS 项目

## 当前进度

当前项目已进入“前台完成基础视觉 + 后台与 API 开发启动”的阶段。

已完成：

- 官网前台页面第一阶段视觉实现
- 首页、分页、详情页的沉浸式 Banner 与卡片比例细化
- Express 后端骨架拆分为模块化结构
- SQLite 数据库初始化与 Demo 数据落库
- Demo Banner 下载到本地公共目录
- 后台独立登录页
- 后台仪表盘
- 后台导航管理
- 后台模板管理
- 后台 Banner 管理
- 后台内容管理
- 富文本编辑器基础版
- 图片上传接口基础版

当前仍在持续迭代：

- 前台改为正式消费公共 API
- 后台表单与交互继续细化
- 上传媒体库、内容联动与校验增强
- 更完整的权限、发布流与数据约束

## 版本信息

- 当前版本号：`v0.2.0`
- 当前提交备注：沉浸式前端视觉细化，并启动后台 API / CMS 基础开发
- 默认后台 Demo 账号：`admin / Admin@123456`

## 技术栈

- 前台：React + Vite + React Router
- 后台管理：React + Vite + React Router
- 服务端：Express
- 数据库：SQLite（`better-sqlite3`）
- 鉴权：JWT
- 上传：Multer

## 项目结构

```txt
.
├─ api/
│  ├─ server/
│  │  ├─ app.js              # Express 应用装配
│  │  ├─ index.js            # API 服务启动入口
│  │  ├─ init.js             # 数据库初始化脚本
│  │  ├─ data/
│  │  ├─ db/
│  │  ├─ middleware/
│  │  ├─ routes/
│  │  ├─ scripts/
│  │  ├─ services/
│  │  └─ utils/
│  └─ tmp/
│     └─ site-admin.sqlite   # SQLite 数据库文件
├─ web/
│  ├─ public/
│  │  └─ media/
│  │     ├─ demo/            # Demo Banner / 静态媒体
│  │     ├─ imported/        # 导入的全景封面
│  │     └─ uploads/         # 后台上传图片
│  ├─ src/
│  │  ├─ admin/              # 后台管理前端
│  │  ├─ components/         # 前台通用组件
│  │  ├─ context/
│  │  ├─ data/
│  │  ├─ pages/
│  │  ├─ services/
│  │  ├─ styles/
│  │  └─ utils/
│  ├─ index.html
│  └─ vite.config.js
└─ README.md
```

## 后台设计说明

后台当前采用“前后端分离、同仓库维护”的方式：

- 前台页面走 `/`
- 后台页面走 `/admin/*`
- 后台 API 走 `/api/admin/*`
- 前台公共 API 走 `/api/public/*`

当前后台数据模型重点覆盖：

- 导航管理（支持父子层级）
- Banner 管理
- 模板管理
- 内容管理
  - 全景内容
  - 案例内容
  - 新闻内容
- 首页推荐 / 置顶控制
- 富文本正文
- 封面图 / 缩略图

说明：

- 你提到的“各导航内卡片子类”，当前用“子导航”统一承接，这样结构更干净，前台分页与后台配置也更一致。
- 案例详情页与新闻详情页当前共用“通用详情模板”思路。

## 数据库说明

SQLite 数据库默认位置：

```txt
api/tmp/site-admin.sqlite
```

当前表结构包括：

- `users`
- `media`
- `templates`
- `navigations`
- `banners`
- `contents`

首轮 Demo 数据包含：

- 默认管理员账号
- 站点主导航与子导航
- 模板定义
- 本地 Banner
- VR / 案例 / 新闻 Demo 内容

## 本地启动

安装依赖：

```bash
npm install
```

初始化数据库：

```bash
npm run db:init
```

同时启动前后端开发环境：

```bash
npm run dev
```

默认地址：

- 前台开发服务：`http://localhost:5173`
- 后端服务：`http://localhost:3000`
- 后台登录页：`http://localhost:5173/admin/login`

只启动前端：

```bash
npm run dev:web
```

只启动后端：

```bash
npm run dev:api
```

构建生产包：

```bash
npm run build
```

构建产物输出到：

```txt
web/dist
```

生产方式启动：

```bash
npm run start
```

## 当前已提供的 API

公共 API：

- `GET /api/health`
- `GET /api/public/navigation`
- `GET /api/public/home`
- `GET /api/public/contents`
- `GET /api/public/contents/:id`

后台 API：

- `POST /api/admin/auth/login`
- `GET /api/admin/auth/me`
- `GET /api/admin/bootstrap`
- `GET /api/admin/dashboard`
- `GET/POST/PUT/DELETE /api/admin/templates`
- `GET/POST/PUT/DELETE /api/admin/navigations`
- `GET/PUT /api/admin/banners`
- `GET/POST/PUT/DELETE /api/admin/contents`
- `GET /api/admin/media`
- `POST /api/admin/media/upload`
- `GET /api/admin/meta`

## 下一阶段建议

建议下一轮按下面顺序继续：

1. 前台页面改为消费 `/api/public/*`
2. 后台内容表单增加更多校验与联动
3. 媒体库管理页独立出来
4. 增加关于我们、首页模块配置、SEO 配置
5. 增加账户管理、角色权限
6. 增加发布流、草稿箱、回收站

## 备注

当前这版后台已经可以作为第一轮可运行原型继续扩展，不需要重搭结构，下一步直接在现有骨架上做数据打通和交互细化即可。
