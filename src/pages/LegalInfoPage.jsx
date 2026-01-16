// ============================================
// LegalInfoPage.jsx - WITH CSS IMPORT
// ============================================
// src/pages/LegalInfoPage.jsx

import React from 'react';
import LegalInfoSearch from '../components/legal-info/LegalInfoSearch';
import { FaBook, FaGavel, FaUsers } from 'react-icons/fa';

// CSS Import
import '../styles/pages/legal-info.css';

const LegalInfoPage = () => {
  return (
    <div className="page-container legal-info-page">
      <div className="page-hero">
        <h1>Legal Information Center</h1>
        <p>Access comprehensive legal knowledge and resources</p>
      </div>

      <div className="info-features">
        <div className="info-feature">
          <FaBook className="feature-icon" />
          <h3>Comprehensive Guides</h3>
          <p>Detailed articles on various legal topics</p>
        </div>
        <div className="info-feature">
          <FaGavel className="feature-icon" />
          <h3>Legal Definitions</h3>
          <p>Understand complex legal terms simply</p>
        </div>
        <div className="info-feature">
          <FaUsers className="feature-icon" />
          <h3>Know Your Rights</h3>
          <p>Learn about your legal rights and obligations</p>
        </div>
      </div>

      <LegalInfoSearch />
    </div>
  );
};

export default LegalInfoPage;



