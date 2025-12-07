import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

const Admin = () => {
  const navigate = useNavigate();
  const [athletes, setAthletes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingAthlete, setEditingAthlete] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    gender: '男',
    age: '',
    event: '',
    team: '',
    phone: '',
    photo: ''
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await axios.get('/api/auth/check', {
        withCredentials: true
      });
      if (response.data.success && response.data.isAuthenticated) {
        setIsAuthenticated(true);
        fetchAthletes();
      } else {
        navigate('/admin/login');
      }
    } catch (error) {
      console.error('验证登录失败:', error);
      navigate('/admin/login');
    } finally {
      setCheckingAuth(false);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post('/api/auth/logout', {}, {
        withCredentials: true
      });
      navigate('/admin/login');
    } catch (error) {
      console.error('登出失败:', error);
    }
  };

  const fetchAthletes = async () => {
    try {
      const response = await axios.get('/api/athletes', {
        withCredentials: true
      });
      if (response.data.success) {
        setAthletes(response.data.data);
      }
    } catch (error) {
      console.error('获取运动员列表失败:', error);
      if (error.response?.status === 401) {
        navigate('/admin/login');
      } else {
        alert('Failed to fetch athlete list');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      // 创建预览URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setSelectedFile(null);
      // 如果清空文件选择，恢复显示原有照片（如果是编辑模式）
      if (editingAthlete && formData.photo) {
        setPreviewUrl(`/img/${encodeURIComponent(formData.photo)}?t=${Date.now()}`);
      } else {
        setPreviewUrl('');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = new FormData();
      submitData.append('name', formData.name);
      submitData.append('gender', formData.gender);
      submitData.append('age', formData.age || '');
      submitData.append('event', formData.event);
      submitData.append('team', formData.team || '');
      submitData.append('phone', formData.phone || '');
      
      // 如果有新选择的文件，上传新文件
      // 如果没有选择新文件，不发送photo字段，后端会从数据库读取原有照片
      if (selectedFile) {
        submitData.append('photo', selectedFile);
      }

      if (editingAthlete) {
        // 更新
        const response = await axios.put(`/api/athletes/${editingAthlete.id}`, submitData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          },
          withCredentials: true
        });
        if (response.data.success) {
          alert('Update successful');
          fetchAthletes();
          handleCloseModal();
        }
      } else {
        // 新增
        const response = await axios.post('/api/athletes', submitData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          },
          withCredentials: true
        });
        if (response.data.success) {
          alert('Add successful');
          fetchAthletes();
          handleCloseModal();
        }
      }
    } catch (error) {
      console.error('操作失败:', error);
      alert(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (athlete) => {
    setEditingAthlete(athlete);
    setFormData({
      name: athlete.name,
      gender: athlete.gender,
      age: athlete.age || '',
      event: athlete.event,
      team: athlete.team || '',
      phone: athlete.phone || '',
      photo: athlete.photo || ''
    });
    setSelectedFile(null);
    // 如果有原有照片，显示预览（添加时间戳避免缓存）
    if (athlete.photo) {
      setPreviewUrl(`/img/${encodeURIComponent(athlete.photo)}?t=${Date.now()}`);
    } else {
      setPreviewUrl('');
    }
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        const response = await axios.delete(`/api/athletes/${id}`, {
          withCredentials: true
        });
        if (response.data.success) {
          alert('Delete successful');
          fetchAthletes();
        }
      } catch (error) {
        console.error('删除失败:', error);
        alert('Delete failed');
      }
    }
  };

  const handleAdd = () => {
    setEditingAthlete(null);
    setFormData({
      name: '',
      gender: '男',
      age: '',
      event: '',
      team: '',
      phone: '',
      photo: ''
    });
    setSelectedFile(null);
    setPreviewUrl('');
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingAthlete(null);
    setSelectedFile(null);
    setPreviewUrl('');
  };

  if (checkingAuth) {
    return (
      <div className="admin-page">
        <div className="container">
          <div className="card">
            <div className="loading">Verifying login status...</div>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  if (loading) {
    return (
      <div className="admin-page">
        <div className="container">
          <div className="card">
            <div className="loading">Loading...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-topbar">
        <div className="admin-topbar-content">
          <h1>Paisley Heights Sports Meet - Admin Management System</h1>
          <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            <button 
              onClick={handleLogout}
              className="admin-back-link"
              style={{ cursor: 'pointer', background: 'transparent', border: '1px solid rgba(255, 255, 255, 0.3)' }}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="card">
          <div className="admin-header">
            <h2>Athlete Information Management</h2>
            <button className="btn btn-primary" onClick={handleAdd}>
              + Add Athlete
            </button>
          </div>

        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Photo</th>
              <th>Name</th>
              <th>Gender</th>
              <th>Age</th>
              <th>Event</th>
              <th>Team</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {athletes.length === 0 ? (
              <tr>
                <td colSpan="9" style={{ textAlign: 'center', padding: '40px' }}>
                  No data available, please add athlete information
                </td>
              </tr>
            ) : (
              athletes.map((athlete) => (
                <tr key={athlete.id}>
                  <td>{athlete.id}</td>
                  <td>
                    {athlete.photo ? (
                      <img 
                        src={`/img/${encodeURIComponent(athlete.photo)}`} 
                        alt={athlete.name}
                        style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }}
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    ) : (
                      <span style={{ color: '#999' }}>None</span>
                    )}
                  </td>
                  <td>{athlete.name}</td>
                  <td>{athlete.gender === '男' ? 'Male' : athlete.gender === '女' ? 'Female' : athlete.gender}</td>
                  <td>{athlete.age || '-'}</td>
                  <td>{athlete.event}</td>
                  <td>{athlete.team || '-'}</td>
                  <td>{athlete.phone || '-'}</td>
                  <td>
                    <button
                      className="btn btn-success"
                      onClick={() => handleEdit(athlete)}
                      style={{ fontSize: '14px', padding: '6px 12px' }}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(athlete.id)}
                      style={{ fontSize: '14px', padding: '6px 12px' }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        </div>
      </div>

      {/* 模态框 */}
      <div className={`modal ${showModal ? 'show' : ''}`} onClick={handleCloseModal}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2>{editingAthlete ? 'Edit Athlete' : 'Add Athlete'}</h2>
            <span className="close" onClick={handleCloseModal}>&times;</span>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Gender *</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleInputChange}
                required
              >
                <option value="男">Male</option>
                <option value="女">Female</option>
              </select>
            </div>
            <div className="form-group">
              <label>Age</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleInputChange}
                min="1"
                max="100"
              />
            </div>
            <div className="form-group">
              <label>Event *</label>
              <input
                type="text"
                name="event"
                value={formData.event}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Team</label>
              <input
                type="text"
                name="team"
                value={formData.team}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label>Photo</label>
              <input
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                onChange={handleFileChange}
                style={{ 
                  width: '100%', 
                  padding: '8px', 
                  border: '2px solid #e0e0e0', 
                  borderRadius: '6px',
                  fontSize: '14px'
                }}
              />
              <p style={{ marginTop: '5px', fontSize: '12px', color: '#666' }}>
                Supported formats: JPG, PNG, GIF, WEBP, max 5MB
              </p>
              {previewUrl && (
                <div style={{ marginTop: '15px' }}>
                  <p style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Photo Preview:</p>
                  <img 
                    src={previewUrl} 
                    alt="Preview" 
                    style={{ 
                      maxWidth: '200px', 
                      maxHeight: '200px', 
                      borderRadius: '8px', 
                      border: '1px solid #ddd',
                      objectFit: 'cover'
                    }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              )}
            </div>
            <div style={{ marginTop: '30px', textAlign: 'right' }}>
              <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {editingAthlete ? 'Update' : 'Add'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Admin;

