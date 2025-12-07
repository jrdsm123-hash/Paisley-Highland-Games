const express = require('express');
const router = express.Router();
const db = require('../config/database');
const upload = require('../middleware/upload');

// 获取所有运动员
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM athletes ORDER BY id DESC');
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取运动员列表失败', error: error.message });
  }
});

// 获取单个运动员
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM athletes WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: '运动员不存在' });
    }
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取运动员信息失败', error: error.message });
  }
});

// 创建运动员（支持文件上传）
router.post('/', upload.single('photo'), async (req, res) => {
  try {
    const { name, gender, age, event, team, phone } = req.body;
    if (!name || !gender || !event) {
      // 如果上传了文件但验证失败，删除已上传的文件
      if (req.file) {
        const fs = require('fs');
        const path = require('path');
        const filePath = path.join(__dirname, '../../client/public/img', req.file.filename);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
      return res.status(400).json({ success: false, message: '请填写必填字段' });
    }
    
    // 如果有上传的文件，使用上传的文件名；否则使用原有的photo值（如果有）
    const photo = req.file ? req.file.filename : (req.body.photo || null);
    
    const [result] = await db.execute(
      'INSERT INTO athletes (name, gender, age, event, team, phone, photo) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, gender, age || null, event, team || null, phone || null, photo]
    );
    res.json({ success: true, message: '添加成功', data: { id: result.insertId } });
  } catch (error) {
    // 如果出错，删除已上传的文件
    if (req.file) {
      const fs = require('fs');
      const path = require('path');
      const filePath = path.join(__dirname, '../../client/public/img', req.file.filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
    res.status(500).json({ success: false, message: '添加失败', error: error.message });
  }
});

// 更新运动员（支持文件上传）
router.put('/:id', upload.single('photo'), async (req, res) => {
  try {
    const { name, gender, age, event, team, phone } = req.body;
    
    // 获取原有照片信息
    const [oldRows] = await db.execute('SELECT photo FROM athletes WHERE id = ?', [req.params.id]);
    const oldPhoto = oldRows.length > 0 ? oldRows[0].photo : null;
    
    // 如果有新上传的文件，使用新文件名；否则保持原有照片
    const photo = req.file ? req.file.filename : (req.body.photo || oldPhoto);
    
    const [result] = await db.execute(
      'UPDATE athletes SET name = ?, gender = ?, age = ?, event = ?, team = ?, phone = ?, photo = ? WHERE id = ?',
      [name, gender, age || null, event, team || null, phone || null, photo, req.params.id]
    );
    
    if (result.affectedRows === 0) {
      // 如果更新失败，删除已上传的新文件
      if (req.file) {
        const fs = require('fs');
        const path = require('path');
        const filePath = path.join(__dirname, '../../client/public/img', req.file.filename);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
      return res.status(404).json({ success: false, message: '运动员不存在' });
    }
    
    // 如果上传了新文件且旧文件存在，删除旧文件
    if (req.file && oldPhoto) {
      const fs = require('fs');
      const path = require('path');
      const oldFilePath = path.join(__dirname, '../../client/public/img', oldPhoto);
      if (fs.existsSync(oldFilePath)) {
        fs.unlinkSync(oldFilePath);
      }
    }
    
    res.json({ success: true, message: '更新成功' });
  } catch (error) {
    // 如果出错，删除已上传的文件
    if (req.file) {
      const fs = require('fs');
      const path = require('path');
      const filePath = path.join(__dirname, '../../client/public/img', req.file.filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
    res.status(500).json({ success: false, message: '更新失败', error: error.message });
  }
});

// 删除运动员
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.execute('DELETE FROM athletes WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: '运动员不存在' });
    }
    res.json({ success: true, message: '删除成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '删除失败', error: error.message });
  }
});

module.exports = router;

