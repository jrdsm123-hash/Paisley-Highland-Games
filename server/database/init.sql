-- 创建数据库
CREATE DATABASE IF NOT EXISTS sports_meet CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE sports_meet;

-- 创建运动员表
CREATE TABLE IF NOT EXISTS athletes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL COMMENT '姓名',
  gender VARCHAR(10) NOT NULL COMMENT '性别',
  age INT COMMENT '年龄',
  event VARCHAR(100) NOT NULL COMMENT '参赛项目',
  team VARCHAR(100) COMMENT '所属队伍',
  phone VARCHAR(20) COMMENT '联系电话',
  photo VARCHAR(255) COMMENT '照片文件名',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='运动员信息表';

-- 插入示例数据
INSERT INTO athletes (name, gender, age, event, team, phone) VALUES
('张三', '男', 20, '100米短跑', '红队', '13800138000'),
('李四', '女', 19, '跳高', '蓝队', '13900139000'),
('王五', '男', 21, '铅球', '红队', '13700137000');

