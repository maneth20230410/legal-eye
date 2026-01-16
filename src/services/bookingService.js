// ============================================
// FIXED bookingService.js
// ============================================
// src/services/bookingService.js

import api from './api';

const bookingService = {
  createBooking: (bookingData) => {
    return api.post('/bookings', bookingData);
  },

  getMyBookings: () => {
    return api.get('/bookings/my-bookings');
  },

  getLawyerBookings: (lawyerId) => {
    return api.get(`/bookings/lawyer/${lawyerId}`);
  },

  getBookingById: (id) => {
    return api.get(`/bookings/${id}`);
  },

  updateBookingStatus: (id, status) => {
    return api.patch(`/bookings/${id}/status`, { status });
  },

  cancelBooking: (id, reason) => {
    return api.patch(`/bookings/${id}/cancel`, { reason });
  },

  rescheduleBooking: (id, newDateTime) => {
    return api.patch(`/bookings/${id}/reschedule`, { newDateTime });
  },

  completeBooking: (id) => {
    return api.patch(`/bookings/${id}/complete`);
  }
};

export { bookingService };
export default bookingService;
