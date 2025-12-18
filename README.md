# Quiz 问答系统

这是一个完整的问答系统，包含前端用户界面、管理后台和后端服务。

## 项目结构

- `Quiz/` - 用户测验前端 (HTML/CSS/JS)
- `vue-admin/` - 管理端前端 (Vue.js)
- `backend/` - 后端服务 (Spring Boot)
- `mysql/` - 数据库初始化脚本

## 系统要求

- Docker (用于数据库)
- JDK 8+ (用于后端服务)
- Node.js 14+ (用于前端)
- Maven 3.6+ (用于后端构建)

## 快速开始

### 1. 启动数据库

```bash
# Windows
db_start.bat

# macOS/Linux
./db_start.sh
```

### 2. 启动后端服务

```bash
# Windows (在backend目录下)
start_backend.bat

# macOS/Linux (在backend目录下)
./start_backend.sh

# 或者手动启动
cd backend
mvn spring-boot:run
```

### 3. 启动管理端前端

```bash
cd vue-admin
npm install
npm run dev
```

### 4. 打开用户测验前端

直接打开 `Quiz/index.html` 文件

## 数据库设计

系统使用 MySQL 数据库，包含以下三张表：

1. `users` - 用户表
2. `questions` - 题目表
3. `quiz_results` - 测验结果表

默认管理员账户：
- 用户名: admin
- 密码: admin123

## 访问地址

- 用户测验前端: file:///D:/browser%20download/react-quiz-front-main/Quiz/index.html
- 管理端前端: http://localhost:3001
- 后端API: http://localhost:8090

## 技术栈

- 前端: HTML/CSS/JS, Vue.js 3, Element Plus
- 后端: Spring Boot, Spring Security, Spring Data JPA
- 数据库: MySQL 8.0
- 认证: JWT (JSON Web Tokens)

## 详细文档

- [数据库设计](DATABASE_DESIGN.md)
- [数据库设置指南](DATABASE_SETUP_GUIDE.md)
- [部署指南](DEPLOYMENT.md)