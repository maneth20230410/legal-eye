// ============================================
// FIXED Login.jsx
// ============================================
// src/pages/Login.jsx

import React from 'react';
import LoginForm from '../components/auth/LoginForm';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-banner">
          <h2>Welcome Back!</h2>
          <p>Login to access your account and manage your legal services</p>
        </div>
        <LoginForm />
        <div className="auth-additional">
          <p>Don't have an account? <Link to="/register">Register here</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;