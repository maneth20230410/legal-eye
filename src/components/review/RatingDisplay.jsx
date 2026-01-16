// ============================================
// RATING DISPLAY
// ============================================
// src/components/review/RatingDisplay.jsx
// Displays star rating

import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const RatingDisplay = ({ rating, showNumber = true, size = 'medium' }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  const sizeClass = size === 'large' ? 'rating-large' : size === 'small' ? 'rating-small' : '';

  return (
    <div className={`rating-display ${sizeClass}`}>
      <div className="stars">
        {[...Array(fullStars)].map((_, i) => (
          <FaStar key={`full-${i}`} className="star filled" />
        ))}
        {hasHalfStar && <FaStarHalfAlt className="star filled" />}
        {[...Array(emptyStars)].map((_, i) => (
          <FaRegStar key={`empty-${i}`} className="star empty" />
        ))}
      </div>
      {showNumber && (
        <span className="rating-number">{rating.toFixed(1)}</span>
      )}
    </div>
  );
};

export default RatingDisplay;