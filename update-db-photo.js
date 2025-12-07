const mysql = require('mysql2');
require('dotenv').config();

console.log('\n正在更新数据库，添加照片字段...\n');

const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  multipleStatements: true
});

connection.connect((err) => {
  if (err) {
    console.error('❌ MySQL连接失败:', err.message);
    console.error('\n请检查:');
    console.error('1. MySQL服务是否已启动');
    console.error('2. .env文件中的配置是否正确');
    process.exit(1);
  }

  console.log('✅ MySQL连接成功\n');

  // 检查字段是否已存在
  connection.query('USE sports_meet', (err) => {
    if (err) {
      console.error('❌ 数据库不存在，请先运行初始化脚本');
      connection.end();
      process.exit(1);
    }

    connection.query(
      'SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = ?',
      ['sports_meet', 'athletes', 'photo'],
      (err, results) => {
        if (err) {
          console.error('❌ 查询失败:', err.message);
          connection.end();
          process.exit(1);
        }

        if (results.length > 0) {
          console.log('✅ 照片字段已存在，无需添加\n');
          connection.end();
        } else {
          // 添加照片字段
          connection.query(
            'ALTER TABLE athletes ADD COLUMN photo VARCHAR(255) COMMENT \'照片文件名\' AFTER phone',
            (err, results) => {
              if (err) {
                console.error('❌ 添加字段失败:', err.message);
                connection.end();
                process.exit(1);
              }

              console.log('✅ 数据库更新成功！照片字段已添加\n');
              connection.end();
            }
          );
        }
      }
    );
  });
});


