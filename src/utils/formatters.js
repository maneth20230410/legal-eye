// src/utils/formatters.js
// Data formatting utility functions
// Provides consistent formatting for dates, currency, phone numbers, etc.

export const formatters = {
  // Format date to readable string
  formatDate: (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  },

  // Format date and time
  formatDateTime: (dateTime) => {
    if (!dateTime) return '';
    const dt = new Date(dateTime);
    return dt.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  },

  // Format time only
  formatTime: (time) => {
    if (!time) return '';
    const t = new Date(time);
    return t.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  },

  // Format currency
  formatCurrency: (amount, currency = 'LKR') => {
    if (!amount && amount !== 0) return '';
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: currency
    }).format(amount);
  },

  // Format phone number
  formatPhone: (phone) => {
    if (!phone) return '';
    const cleaned = phone.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
      return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return phone;
  },

  // Capitalize first letter
  capitalize: (str) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  },

  // Truncate text with ellipsis
  truncate: (str, length = 100) => {
    if (!str || str.length <= length) return str;
    return str.substring(0, length) + '...';
  },

  // Format rating display
  formatRating: (rating) => {
    if (!rating) return '0.0';
    return parseFloat(rating).toFixed(1);
  },

  // Get initials from name
  getInitials: (name) => {
    if (!name) return '';
    return name
      .split(' ')
      .map(word => word.charAt(0).toUpperCase())
      .join('')
      .substring(0, 2);
  },

  // Format booking status
  formatStatus: (status) => {
    if (!status) return '';
    return status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  }
};