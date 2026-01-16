// ============================================
// FIXED legalInfoService.js
// ============================================
// src/services/legalInfoService.js

import api from './api';

const legalInfoService = {
  getAllArticles: (params) => {
    return api.get('/legal-info', { params });
  },

  getArticleById: (id) => {
    return api.get(`/legal-info/${id}`);
  },

  searchArticles: (searchQuery) => {
    return api.get('/legal-info/search', { params: { q: searchQuery } });
  },

  getArticlesByCategory: (category) => {
    return api.get('/legal-info/category', { params: { category } });
  },

  getPopularArticles: () => {
    return api.get('/legal-info/popular');
  },

  getRelatedArticles: (articleId) => {
    return api.get(`/legal-info/${articleId}/related`);
  },

  createArticle: (articleData) => {
    return api.post('/legal-info', articleData);
  },

  updateArticle: (id, articleData) => {
    return api.put(`/legal-info/${id}`, articleData);
  },

  deleteArticle: (id) => {
    return api.delete(`/legal-info/${id}`);
  }
};

export { legalInfoService };
export default legalInfoService;