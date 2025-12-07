-- 添加照片字段到运动员表
USE sports_meet;

ALTER TABLE athletes 
ADD COLUMN photo VARCHAR(255) COMMENT '照片文件名' AFTER phone;


