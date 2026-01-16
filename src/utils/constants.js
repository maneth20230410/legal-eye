// src/utils/constants.js
// Centralized constants for the application
// Includes legal specializations, status values, and configuration

export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const LEGAL_SPECIALIZATIONS = [
  'Criminal Law',
  'Civil Law',
  'Family Law',
  'Corporate Law',
  'Real Estate Law',
  'Immigration Law',
  'Intellectual Property',
  'Tax Law',
  'Employment Law',
  'Environmental Law',
  'Personal Injury',
  'Bankruptcy Law'
];

export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
};

export const USER_ROLES = {
  CLIENT: 'client',
  LAWYER: 'lawyer',
  ADMIN: 'admin'
};

export const TIME_SLOTS = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
];

export const RATING_VALUES = [1, 2, 3, 4, 5];

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12
};