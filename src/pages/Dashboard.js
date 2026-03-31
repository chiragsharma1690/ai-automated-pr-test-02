import React from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <div>Redirecting...</div>;
  }

  return (
    <div id="dashboard" className="flex flex-col items-center justify-center h-screen">
      <h2 className="text-2xl font-bold mb-4">Welcome to the Dashboard</h2>
      <LogoutButton />
    </div>
  );
};

export default Dashboard;
