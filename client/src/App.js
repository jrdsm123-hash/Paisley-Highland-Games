import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Athletes from './pages/Athletes';
import Countdown from './pages/Countdown';
import Admin from './pages/Admin';
import AdminLogin from './pages/AdminLogin';
import './App.css';

// 前端页面布局（带导航栏）
const FrontendLayout = ({ children }) => (
  <>
    <Navbar />
    {children}
  </>
);

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* 后台管理登录页面 */}
          <Route path="/admin/login" element={<AdminLogin />} />
          
          {/* 后台管理页面 - 独立显示，不显示导航栏 */}
          <Route path="/admin" element={<Admin />} />
          
          {/* 前端页面 - 显示导航栏 */}
          <Route path="/" element={<FrontendLayout><Home /></FrontendLayout>} />
          <Route path="/athletes" element={<FrontendLayout><Athletes /></FrontendLayout>} />
          <Route path="/countdown" element={<FrontendLayout><Countdown /></FrontendLayout>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

