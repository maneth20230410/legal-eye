// src/components/auth/ProtectedRoute.jsx
// Protected route wrapper component
// Redirects to login if user is not authenticated
// Checks user role for role-based access control

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Loader from '../common/Loader';

const ProtectedRoute = ({ children, role }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return <Loader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check role if specified
  if (role && user?.role !== role) {
    // Redirect based on user role
    const redirectPath = user?.role === 'lawyer' ? '/lawyer/dashboard' : '/client/dashboard';
    return <Navigate to={redirectPath} replace />;
  }

  return children;
};

export default ProtectedRoute;