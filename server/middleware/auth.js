// 验证管理员登录的中间件
const requireAuth = (req, res, next) => {
  if (req.session && req.session.isAuthenticated) {
    return next();
  } else {
    return res.status(401).json({ success: false, message: '请先登录' });
  }
};

module.exports = requireAuth;


