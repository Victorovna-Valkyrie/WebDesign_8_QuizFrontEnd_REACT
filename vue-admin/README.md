# Quiz 管理后台 (Vue版)

基于 Vue 3 + Element Plus 的 Quiz 管理后台系统

## 功能特性

- 管理员登录认证
- 用户管理（增删改查、分页、搜索、重置密码）
- 题目管理（增删改查、分页、搜索）
- 基于 JWT 的权限验证
- 响应式布局

## 技术栈

- Vue 3
- Vue Router 4
- Element Plus
- Axios
- js-cookie

## 项目结构

```
src/
├── views/           # 页面组件
│   ├── Login.vue           # 登录页面
│   ├── Dashboard.vue       # 仪表盘布局
│   ├── UserManagement.vue  # 用户管理页面
│   └── QuestionManagement.vue # 题目管理页面
├── router/          # 路由配置
│   └── index.js
├── utils/           # 工具类
│   ├── api.js       # Axios封装
│   └── auth.js      # 认证相关工具
└── main.js          # 入口文件
```

## 安装与运行

### 安装依赖

```bash
npm install
```

### 开发环境运行

```bash
npm run dev
```

默认访问地址: http://localhost:3001

### 生产环境构建

```bash
npm run build
```

## API 接口

后端API基础地址: `http://localhost:8080`

### 认证相关
- POST `/api/admin/login` - 管理员登录

### 用户管理
- GET `/api/admin/users` - 获取用户列表
- POST `/api/admin/users` - 添加用户
- PUT `/api/admin/users/{id}` - 编辑用户
- DELETE `/api/admin/users/{id}` - 删除用户
- PUT `/api/admin/users/{id}/reset-password` - 重置用户密码

### 题目管理
- GET `/api/admin/questions` - 获取题目列表
- POST `/api/admin/questions` - 添加题目
- PUT `/api/admin/questions/{id}` - 编辑题目
- DELETE `/api/admin/questions/{id}` - 删除题目

## 注意事项

1. 管理员登录后token会保存在cookie中，有效期为7天
2. 用户类型：0-普通用户，1-管理员
3. 重置密码默认为"123456"
4. 分页大小默认为10条/页