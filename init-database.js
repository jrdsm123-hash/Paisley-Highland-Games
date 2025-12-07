const mysql = require('mysql2');
require('dotenv').config();
const fs = require('fs');
const path = require('path');

console.log('\n╔══════════════════════════════════════╗');
console.log('║   数据库初始化工具 (Node.js版本)    ║');
console.log('╚══════════════════════════════════════╝\n');

// 读取SQL文件
const sqlFile = path.join(__dirname, 'server', 'database', 'init.sql');
let sqlContent = '';

try {
  sqlContent = fs.readFileSync(sqlFile, 'utf8');
} catch (error) {
  console.error('❌ 无法读取SQL文件:', error.message);
  process.exit(1);
}

// 创建数据库连接（不指定数据库，因为可能还不存在）
const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  multipleStatements: true  // 允许执行多条SQL语句
});

console.log('正在连接MySQL服务器...');
console.log('配置信息:');
console.log('  主机:', process.env.DB_HOST || 'localhost');
console.log('  用户:', process.env.DB_USER || 'root');
console.log('  密码:', process.env.DB_PASSWORD ? '***' : '(未设置)');
console.log('');

connection.connect((err) => {
  if (err) {
    console.error('❌ MySQL连接失败!');
    console.error('错误信息:', err.message);
    console.error('\n请检查:');
    console.error('1. MySQL服务是否已启动');
    console.error('2. .env文件中的配置是否正确');
    console.error('3. 用户名和密码是否正确');
    console.error('\n提示: 如果MySQL未启动，请先启动MySQL服务');
    process.exit(1);
  }

  console.log('✅ MySQL服务器连接成功！\n');
  console.log('正在执行数据库初始化脚本...\n');

  // 执行SQL脚本
  connection.query(sqlContent, (err, results) => {
    if (err) {
      console.error('❌ 数据库初始化失败!');
      console.error('错误信息:', err.message);
      console.error('\n可能的原因:');
      console.error('1. 数据库已存在（可以忽略此错误）');
      console.error('2. 权限不足');
      console.error('3. SQL语法错误');
      connection.end();
      process.exit(1);
    }

    console.log('✅ 数据库初始化成功！\n');
    console.log('已创建:');
    console.log('  - 数据库: sports_meet');
    console.log('  - 数据表: athletes');
    console.log('  - 示例数据: 3条记录\n');

    // 测试查询
    connection.query('USE sports_meet', (err) => {
      if (err) {
        console.error('切换数据库失败:', err.message);
        connection.end();
        return;
      }

      connection.query('SELECT COUNT(*) as count FROM athletes', (err, results) => {
        if (err) {
          console.error('查询失败:', err.message);
        } else {
          console.log('✅ 验证成功: 当前有', results[0].count, '条运动员记录');
        }
        
        connection.end();
        console.log('\n数据库初始化完成！\n');
      });
    });
  });
});


