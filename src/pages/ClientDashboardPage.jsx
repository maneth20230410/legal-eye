// ============================================
// FIXED ClientDashboardPage.jsx
// ============================================
// src/pages/ClientDashboardPage.jsx

import React from 'react';
import ClientDashboard from '../components/client/ClientDashboard';

const ClientDashboardPage = () => {
  return (
    <div className="page-container dashboard-page">
      <ClientDashboard />
    </div>
  );
};

export default ClientDashboardPage;