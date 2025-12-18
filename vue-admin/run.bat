@echo off
echo 正在启动 Quiz 管理后台 (Vue版)...

REM 检查 Node.js 是否安装
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未找到 Node.js，请先安装 Node.js
    pause
    exit /b 1
)

REM 检查 npm 是否安装
npm -v >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未找到 npm，请先安装 Node.js (包含 npm)
    pause
    exit /b 1
)

REM 安装依赖
echo 正在安装依赖...
npm install

REM 启动开发服务器
echo 正在启动开发服务器...
npm run dev

pause