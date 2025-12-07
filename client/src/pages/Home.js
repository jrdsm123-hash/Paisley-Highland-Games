import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Paisley Heights Sports Meet</h1>
          <p className="hero-subtitle">Showcase Athletic Excellence, Pursue Outstanding Achievements</p>
          <div className="hero-buttons">
            <a href="/athletes" className="btn btn-primary">View Athletes</a>
            <a href="/countdown" className="btn btn-secondary">Opening Ceremony Countdown</a>
          </div>
        </div>
      </div>
      
      <div className="container">
        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">🏃</div>
            <h3>Exciting Events</h3>
            <p>Multiple sports events showcasing athletes' excellence</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Outstanding Athletes</h3>
            <p>Excellent athletes from various teams gather together</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⏰</div>
            <h3>Countdown</h3>
            <p>Real-time countdown to the opening ceremony</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

