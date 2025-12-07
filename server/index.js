const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const session = require('express-session');
const db = require('./config/database');
const athleteRoutes = require('./routes/athletes');
const authRoutes = require('./routes/auth');
const requireAuth = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 5000;

// 配置CORS，允许携带凭证
const corsOptions = {
  origin: 'http://localhost:3000',
  credentials: true
};

// 中间件
app.use(cors(corsOptions));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 配置session
app.use(session({
  secret: 'paisley-highland-sports-secret-key-2024',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, // 开发环境设为false，生产环境使用HTTPS时设为true
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24小时
  }
}));

// 数据库连接测试（异步，不阻塞服务器启动）
(async () => {
  try {
    const connection = await db.getConnection();
    console.log('MySQL数据库连接成功');
    connection.release();
  } catch (err) {
    console.error('数据库连接失败:', err.message);
    console.log('提示: 请确保MySQL服务已启动，并且数据库已创建');
    console.log('可以运行 server/database/init.sql 来初始化数据库');
  }
})();

// 路由
app.use('/api/auth', authRoutes);
app.use('/api/athletes', requireAuth, athleteRoutes);

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '服务器运行正常' });
});

app.listen(PORT, () => {
  console.log(`服务器运行在端口 ${PORT}`);
});

