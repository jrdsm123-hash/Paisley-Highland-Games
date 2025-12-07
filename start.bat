@echo off
chcp 65001 >nul
title 佩斯利高地运动会 - 一键启动
color 0A

echo.
echo ╔══════════════════════════════════════╗
echo ║   佩斯利高地运动会                   ║
echo ║   一键启动脚本                        ║
echo ╚══════════════════════════════════════╝
echo.

REM 创建 .env 文件（如果不存在）
if not exist .env (
    echo [步骤 1/4] 正在创建 .env 文件...
    (
        echo DB_HOST=localhost
        echo DB_USER=root
        echo DB_PASSWORD=123456
        echo DB_NAME=sports_meet
        echo PORT=5000
    ) > .env
    echo ✓ .env 文件已创建
    echo.
) else (
    echo [步骤 1/4] ✓ .env 文件已存在
    echo.
)

REM 安装后端依赖
if not exist node_modules (
    echo [步骤 2/4] 正在安装后端依赖，请稍候...
    call npm install
    if errorlevel 1 (
        echo ✗ 后端依赖安装失败
        pause
        exit /b 1
    )
    echo ✓ 后端依赖安装完成
    echo.
) else (
    echo [步骤 2/4] ✓ 后端依赖已就绪
    echo.
)

REM 安装前端依赖
if not exist client\node_modules (
    echo [步骤 3/4] 正在安装前端依赖，请稍候...
    cd client
    call npm install
    if errorlevel 1 (
        echo ✗ 前端依赖安装失败
        cd ..
        pause
        exit /b 1
    )
    cd ..
    echo ✓ 前端依赖安装完成
    echo.
) else (
    echo [步骤 3/4] ✓ 前端依赖已就绪
    echo.
)

echo [步骤 4/4] 正在启动服务器...
echo.
echo ═══════════════════════════════════════
echo   服务器信息
echo ═══════════════════════════════════════
echo.
echo 📱 前端地址:  http://localhost:3000
echo 🔧 后端地址:  http://localhost:5000
echo 🔐 后台管理:  http://localhost:3000/admin/login
echo.
echo 💡 默认管理员账号:
echo    用户名: admin
echo    密码: admin123
echo.
echo ⚠️  按 Ctrl+C 可停止服务器
echo.
echo ═══════════════════════════════════════
echo.

call npm run dev

pause
