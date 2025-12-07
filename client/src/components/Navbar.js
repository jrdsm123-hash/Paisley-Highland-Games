import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Paisley Heights Sports Meet
        </Link>
        <ul className="navbar-menu">
          <li>
            <Link 
              to="/" 
              className={location.pathname === '/' ? 'active' : ''}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/athletes" 
              className={location.pathname === '/athletes' ? 'active' : ''}
            >
              Athletes
            </Link>
          </li>
          <li>
            <Link 
              to="/countdown" 
              className={location.pathname === '/countdown' ? 'active' : ''}
            >
              Countdown
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

