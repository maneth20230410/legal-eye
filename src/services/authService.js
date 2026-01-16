// ============================================
// FIXED authService.js
// ============================================
// src/services/authService.js

import api from './api';

const authService = {
  login: (credentials) => {
    return api.post('/auth/login', credentials);
  },

  register: (userData) => {
    return api.post('/auth/register', userData);
  },

  getProfile: () => {
    return api.get('/auth/profile');
  },

  updateProfile: (userId, profileData) => {
    return api.put(`/auth/profile/${userId}`, profileData);
  },

  changePassword: (passwordData) => {
    return api.post('/auth/change-password', passwordData);
  },

  forgotPassword: (email) => {
    return api.post('/auth/forgot-password', { email });
  },

  resetPassword: (token, newPassword) => {
    return api.post('/auth/reset-password', { token, newPassword });
  }
};

export { authService };
export default authService;