// ============================================
// LawyerListPage.jsx - WITH CSS IMPORT
// ============================================
// src/pages/LawyerListPage.jsx

import React from 'react';
import SearchLawyers from '../components/client/SearchLawyers';

// CSS Import
import '../styles/pages/find-lawyers.css';

const LawyerListPage = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Find a Lawyer</h1>
        <p>Search and connect with experienced legal professionals</p>
      </div>
      <SearchLawyers />
    </div>
  );
};

export default LawyerListPage;