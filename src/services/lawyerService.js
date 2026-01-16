// ============================================
// FIXED lawyerService.js
// ============================================
// src/services/lawyerService.js

import api from './api';

const lawyerService = {
  getAllLawyers: (params) => {
    return api.get('/lawyers', { params });
  },

  getLawyerById: (id) => {
    return api.get(`/lawyers/${id}`);
  },

  createLawyerProfile: (profileData) => {
    return api.post('/lawyers', profileData);
  },

  updateLawyerProfile: (id, profileData) => {
    return api.put(`/lawyers/${id}`, profileData);
  },

  deleteLawyerProfile: (id) => {
    return api.delete(`/lawyers/${id}`);
  },

  searchLawyers: (searchParams) => {
    return api.get('/lawyers/search', { params: searchParams });
  },

  getLawyerAvailability: (lawyerId, date) => {
    return api.get(`/lawyers/${lawyerId}/availability`, { params: { date } });
  },

  setAvailability: (lawyerId, availabilityData) => {
    return api.post(`/lawyers/${lawyerId}/availability`, availabilityData);
  },

  updateAvailability: (lawyerId, availabilityId, data) => {
    return api.put(`/lawyers/${lawyerId}/availability/${availabilityId}`, data);
  },

  getLawyerStats: (lawyerId) => {
    return api.get(`/lawyers/${lawyerId}/stats`);
  }
};

export { lawyerService };
export default lawyerService;