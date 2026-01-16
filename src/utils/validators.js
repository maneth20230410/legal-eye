// src/utils/validators.js
// Form validation utility functions
// Provides reusable validation logic for forms

export const validators = {
  // Email validation
  isValidEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Password validation (min 8 chars, 1 uppercase, 1 lowercase, 1 number)
  isValidPassword: (password) => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return passwordRegex.test(password);
  },

  // Phone number validation
  isValidPhone: (phone) => {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
  },

  // Required field validation
  isRequired: (value) => {
    return value !== null && value !== undefined && value.toString().trim() !== '';
  },

  // Min length validation
  minLength: (value, min) => {
    return value && value.length >= min;
  },

  // Max length validation
  maxLength: (value, max) => {
    return value && value.length <= max;
  },

  // Number validation
  isNumber: (value) => {
    return !isNaN(parseFloat(value)) && isFinite(value);
  },

  // Positive number validation
  isPositiveNumber: (value) => {
    return validators.isNumber(value) && parseFloat(value) > 0;
  },

  // Date validation (not in past)
  isFutureDate: (date) => {
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate >= today;
  },

  // URL validation
  isValidUrl: (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }
};

// Form error messages
export const errorMessages = {
  required: 'This field is required',
  invalidEmail: 'Please enter a valid email address',
  invalidPassword: 'Password must be at least 8 characters with uppercase, lowercase and number',
  invalidPhone: 'Please enter a valid phone number',
  passwordMismatch: 'Passwords do not match',
  minLength: (min) => `Minimum ${min} characters required`,
  maxLength: (max) => `Maximum ${max} characters allowed`,
  invalidNumber: 'Please enter a valid number',
  invalidDate: 'Please select a valid future date',
  invalidUrl: 'Please enter a valid URL'
};