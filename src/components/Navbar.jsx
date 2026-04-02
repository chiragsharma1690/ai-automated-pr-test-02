import React from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { theme, toggleTheme } = useAuth();

  return (
    <nav className={`navbar ${theme}`}>
      <div id="navbar">
        {/* Navbar content */}
        <button onClick={toggleTheme}>
          Toggle {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
