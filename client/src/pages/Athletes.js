import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './Athletes.css';

const Athletes = () => {
  const [athletes, setAthletes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dataVersion, setDataVersion] = useState(0);
  const intervalRef = useRef(null);

  const fetchAthletes = async () => {
    try {
      const response = await axios.get('/api/athletes');
      if (response.data.success) {
        setAthletes(response.data.data);
        // 数据更新时，更新版本号以刷新图片缓存
        setDataVersion(prev => prev + 1);
      }
    } catch (error) {
      console.error('获取运动员列表失败:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // 初始加载
    fetchAthletes();

    // 设置定期刷新：每5秒自动刷新一次
    intervalRef.current = setInterval(() => {
      fetchAthletes();
    }, 5000);

    // 页面可见性变化时刷新（用户切换回页面时）
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        fetchAthletes();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // 窗口获得焦点时刷新
    const handleFocus = () => {
      fetchAthletes();
    };
    window.addEventListener('focus', handleFocus);

    // 清理函数
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  if (loading) {
    return (
      <div className="container">
        <div className="card">
          <div className="loading">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Athletes List</h1>
        {athletes.length === 0 ? (
          <p className="no-data">No athlete information available</p>
        ) : (
          <div className="athletes-grid">
            {athletes.map((athlete) => (
              <div key={athlete.id} className="athlete-card">
                {athlete.photo && (
                  <div className="athlete-photo">
                    <img 
                      src={`/img/${encodeURIComponent(athlete.photo)}?v=${dataVersion}`} 
                      alt={athlete.name}
                      key={`${athlete.id}-${athlete.photo}-${dataVersion}`}
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                )}
                <div className="athlete-header">
                  <h3>{athlete.name}</h3>
                  <span className={`gender-badge ${athlete.gender === '男' || athlete.gender === 'Male' ? 'male' : 'female'}`}>
                    {athlete.gender === '男' ? 'Male' : athlete.gender === '女' ? 'Female' : athlete.gender}
                  </span>
                </div>
                <div className="athlete-info">
                  <p><strong>Age:</strong> {athlete.age || 'Not provided'}</p>
                  <p><strong>Event:</strong> {athlete.event}</p>
                  <p><strong>Team:</strong> {athlete.team || 'Not provided'}</p>
                  {athlete.phone && <p><strong>Phone:</strong> {athlete.phone}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Athletes;

