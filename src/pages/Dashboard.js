import React from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { theme } = useAuth();

  return (
    <div className={`dashboard ${theme}`}>
      {/* Dashboard content */}
      <h1>Welcome to the Dashboard</h1>
    </div>
  );
};

export default Dashboard;
