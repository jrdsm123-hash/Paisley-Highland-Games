const mysql = require('mysql2');
require('dotenv').config();

console.log('\n正在测试数据库连接...\n');
console.log('配置信息:');
console.log('  主机:', process.env.DB_HOST || 'localhost');
console.log('  用户:', process.env.DB_USER || 'root');
console.log('  数据库:', process.env.DB_NAME || 'sports_meet');
console.log('  密码:', process.env.DB_PASSWORD ? '***' : '(未设置)');
console.log('');

const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'sports_meet'
});

connection.connect((err) => {
  if (err) {
    console.error('❌ 数据库连接失败!');
    console.error('错误信息:', err.message);
    console.error('\n请检查:');
    console.error('1. MySQL服务是否已启动');
    console.error('2. .env文件中的配置是否正确');
    console.error('3. 数据库是否已创建（运行 server/database/init.sql）');
    process.exit(1);
  }
  
  console.log('✅ 数据库连接成功！\n');
  
  // 测试查询
  connection.query('SELECT COUNT(*) as count FROM athletes', (err, results) => {
    if (err) {
      console.error('❌ 查询失败:', err.message);
      console.error('提示: 请先运行 server/database/init.sql 初始化数据库');
    } else {
      console.log('✅ 数据表正常');
      console.log('   当前有', results[0].count, '条运动员记录\n');
    }
    
    connection.end();
    console.log('数据库连接测试完成！\n');
  });
});


