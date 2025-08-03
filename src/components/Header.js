import React from 'react';
import logo from '../assets/Group 5188.png';
const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <img src={logo} alt="VibeStrings Logo" />
        </div>
      </div>
    </header>
  );
};

export default Header; 