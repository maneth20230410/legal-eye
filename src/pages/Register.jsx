// ============================================
// FIXED Register.jsx
// ============================================
// src/pages/Register.jsx

import React from 'react';
import RegisterForm from '../components/auth/RegisterForm';
import { Link } from 'react-router-dom';

const Register = () => {
  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-banner">
          <h2>Join Legal Eye</h2>
          <p>Create your account to connect with lawyers or offer legal services</p>
        </div>
        <RegisterForm />
        <div className="auth-additional">
          <p>Already have an account? <Link to="/login">Login here</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;