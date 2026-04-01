import React from 'react';
import { useAuth } from '../context/AuthProvider';

const Dashboard = () => {
  const { isAuthenticated, token } = useAuth();

  if (!isAuthenticated) return <div>Redirecting...</div>;

  return (
    <div id="dashboardContent">
      <h1>Welcome to the Dashboard</h1>
      <p>Your token: {token}</p>
      <LogoutButton />
    </div>
  );
};

export default Dashboard;
