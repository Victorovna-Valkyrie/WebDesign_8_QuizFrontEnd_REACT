#!/bin/bash

# Quiz 管理后台 (Vue版) 运行脚本

echo "正在启动 Quiz 管理后台 (Vue版)..."

# 检查 Node.js 是否安装
if ! command -v node &> /dev/null
then
    echo "错误: 未找到 Node.js，请先安装 Node.js"
    exit 1
fi

# 检查 npm 是否安装
if ! command -v npm &> /dev/null
then
    echo "错误: 未找到 npm，请先安装 Node.js (包含 npm)"
    exit 1
fi

# 安装依赖
echo "正在安装依赖..."
npm install

# 启动开发服务器
echo "正在启动开发服务器..."
npm run dev