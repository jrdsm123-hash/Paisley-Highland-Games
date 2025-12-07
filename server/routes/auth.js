const express = require('express');
const router = express.Router();

// 管理员账号配置
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin123';

// 登录
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    req.session.isAuthenticated = true;
    req.session.username = username;
    res.json({ success: true, message: '登录成功' });
  } else {
    res.status(401).json({ success: false, message: '用户名或密码错误' });
  }
});

// 登出
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ success: false, message: '登出失败' });
    }
    res.json({ success: true, message: '登出成功' });
  });
});

// 检查登录状态
router.get('/check', (req, res) => {
  if (req.session && req.session.isAuthenticated) {
    res.json({ success: true, isAuthenticated: true, username: req.session.username });
  } else {
    res.json({ success: true, isAuthenticated: false });
  }
});

module.exports = router;


