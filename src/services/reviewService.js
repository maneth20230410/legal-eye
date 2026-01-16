// ============================================
// FIXED reviewService.js
// ============================================
// src/services/reviewService.js

import api from './api';

const reviewService = {
  createReview: (reviewData) => {
    return api.post('/reviews', reviewData);
  },

  getLawyerReviews: (lawyerId, params) => {
    return api.get(`/reviews/lawyer/${lawyerId}`, { params });
  },

  getReviewById: (id) => {
    return api.get(`/reviews/${id}`);
  },

  updateReview: (id, reviewData) => {
    return api.put(`/reviews/${id}`, reviewData);
  },

  deleteReview: (id) => {
    return api.delete(`/reviews/${id}`);
  },

  getMyReviews: () => {
    return api.get('/reviews/my-reviews');
  },

  getLawyerRating: (lawyerId) => {
    return api.get(`/reviews/lawyer/${lawyerId}/rating`);
  },

  reportReview: (reviewId, reason) => {
    return api.post(`/reviews/${reviewId}/report`, { reason });
  }
};

export { reviewService };
export default reviewService;