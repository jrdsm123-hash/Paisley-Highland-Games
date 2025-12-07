# 佩斯利高地运动会网站

基于 React 和 Node.js 的运动会管理系统，包含运动员信息管理和开幕式倒计时功能。

## 功能特性

- 🏠 **首页** - 展示运动会介绍和特色功能
- 👥 **运动员页面** - 查看所有运动员信息，支持自动刷新
- ⏰ **倒计时页面** - 实时显示开幕式倒计时（10分钟循环）
- 🔧 **后台管理** - 运动员信息的增删改查功能，支持登录认证
- 📸 **照片上传** - 支持上传运动员照片

## 技术栈

### 前端
- React 18
- React Router
- Axios
- CSS3

### 后端
- Node.js
- Express
- MySQL2
- Multer（文件上传）
- Express-session（身份认证）

### 数据库
- MySQL

## 项目结构

```
运动会/
├── client/                 # React 前端应用
│   ├── public/
│   │   └── img/           # 上传的照片存储目录
│   ├── src/
│   │   ├── components/    # 组件
│   │   ├── pages/         # 页面
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/                 # Node.js 后端
│   ├── config/            # 配置文件
│   ├── routes/            # API 路由
│   ├── middleware/        # 中间件（认证、上传）
│   ├── database/          # 数据库脚本
│   └── index.js
├── package.json
├── start.bat              # 一键启动脚本
└── README.md
```

## 快速开始

### 方式一：一键启动（Windows 推荐）

双击 `start.bat` 即可自动：
- 创建 `.env` 配置文件（如果不存在）
- 安装依赖（后端和前端）
- 启动前后端服务器

### 方式二：手动安装

#### 1. 安装依赖

```bash
# 安装后端依赖
npm install

# 安装前端依赖
cd client
npm install
cd ..
```

或使用快捷命令：
```bash
npm run install-all
```

#### 2. 配置数据库

1. 确保已安装 MySQL 数据库并正在运行
2. 创建数据库并导入初始化脚本：

```bash
mysql -u root -p < server/database/init.sql
```

3. 在项目根目录创建 `.env` 文件：

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=sports_meet
PORT=5000
```

#### 3. 启动项目

```bash
# 同时启动前后端
npm run dev
```

或分别启动：

```bash
# 终端1：启动后端
npm run server

# 终端2：启动前端
npm run client
```

## 访问地址

### 前端（端口 3000）
- **首页**：http://localhost:3000
- **运动员列表**：http://localhost:3000/athletes
- **倒计时页面**：http://localhost:3000/countdown

### 后台管理（端口 3000）
- **登录页面**：http://localhost:3000/admin/login
- **管理后台**：http://localhost:3000/admin（需要登录）

**默认登录信息：**
- 用户名：`admin`
- 密码：`admin123`

### 后端API（端口 5000）
- **API服务器**：http://localhost:5000
- **运动员API**：http://localhost:5000/api/athletes

## 页面说明

### 首页 (/)
展示运动会基本信息和特色功能。

### 运动员页面 (/athletes)
以卡片形式展示所有运动员信息，包括姓名、性别、年龄、参赛项目、队伍和照片。每5秒自动刷新。

### 倒计时页面 (/countdown)
实时显示开幕式倒计时。每10分钟自动循环一次。

### 后台管理 (/admin)
- 查看所有运动员信息（表格形式）
- 添加新运动员
- 编辑运动员信息
- 删除运动员记录
- 上传运动员照片

## API 接口

### 身份认证
```
POST /api/auth/login       # 登录
POST /api/auth/logout      # 退出登录
GET  /api/auth/check       # 检查登录状态
```

### 运动员管理
```
GET    /api/athletes       # 获取所有运动员
GET    /api/athletes/:id   # 获取单个运动员
POST   /api/athletes       # 创建运动员（支持照片上传）
PUT    /api/athletes/:id   # 更新运动员（支持照片上传）
DELETE /api/athletes/:id   # 删除运动员
```

## 功能详情

### 照片上传
- 支持格式：JPG、JPEG、PNG、GIF、WEBP
- 最大文件大小：5MB
- 照片存储在 `client/public/img/` 目录
- 文件名自动生成，避免冲突

### 自动刷新
- 前端运动员页面每5秒自动刷新
- 页面可见或窗口获得焦点时自动刷新
- 确保数据实时同步

### 倒计时
- 10分钟倒计时循环
- 结束后自动重新开始
- 倒计时结束时显示"开幕式已经开始"消息

## 重要提示

1. **MySQL 服务**：确保 MySQL 服务正在运行
2. **数据库配置**：确保 `.env` 文件中的数据库连接配置正确
3. **端口配置**：
   - 前端：3000
   - 后端：5000
   - 如需修改，请编辑 `client/package.json` 中的 proxy 字段
4. **照片存储**：照片存储在 `client/public/img/` 目录
5. **会话管理**：登录会话24小时后过期

## 开发说明

- 后端使用 Express 框架
- 前端使用 React Router 进行路由管理
- 数据库使用连接池管理连接
- 所有 API 返回格式统一为：`{ success: boolean, data: any, message: string }`

## 故障排除

### 端口被占用
如果端口 3000 或 5000 已被占用，可以：
1. 停止占用端口的进程
2. 或修改配置文件中的端口

### 数据库连接失败
1. 检查 MySQL 服务是否运行
2. 验证 `.env` 文件中的数据库凭据
3. 确保数据库 `sports_meet` 已创建

### 照片上传失败
1. 检查 `client/public/img/` 目录是否存在
2. 验证文件大小（最大5MB）
3. 检查文件格式（仅支持图片格式）

### 前端数据不更新
- 前端每5秒自动刷新
- 如果数据不更新，检查浏览器控制台是否有错误
- 验证后端 API 是否正常工作

## 许可证

ISC
