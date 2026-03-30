import React from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return <div>Redirecting to login...</div>;
  }

  return (
    <div id="dashboardContent" className="flex justify-center items-center h-screen">
      <h2>Welcome to the Dashboard</h2>
      <LogoutButton />
    </div>
  );
};

export default Dashboard;
