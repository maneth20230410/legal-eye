// ============================================
// FIXED ReviewForm.jsx
// ============================================
// src/components/review/ReviewForm.jsx

import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { FaStar } from 'react-icons/fa';
import { reviewService } from '../../services/reviewService';
import { validators, errorMessages } from '../../utils/validators';

const ReviewForm = ({ lawyerId, bookingId, onSuccess }) => {
  const [formData, setFormData] = useState({
    rating: 0,
    title: '',
    comment: ''
  });
  const [hoveredRating, setHoveredRating] = useState(0);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleRatingClick = (rating) => {
    setFormData(prev => ({ ...prev, rating }));
    if (errors.rating) {
      setErrors(prev => ({ ...prev, rating: '' }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.rating || formData.rating === 0) {
      newErrors.rating = 'Please select a rating';
    }

    if (!validators.isRequired(formData.title)) {
      newErrors.title = errorMessages.required;
    }

    if (!validators.isRequired(formData.comment)) {
      newErrors.comment = errorMessages.required;
    } else if (!validators.minLength(formData.comment, 20)) {
      newErrors.comment = errorMessages.minLength(20);
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      await reviewService.createReview({
        ...formData,
        lawyerId,
        bookingId
      });
      toast.success('Review submitted successfully!');
      onSuccess && onSuccess();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <h3>Write a Review</h3>

      <div className="form-group">
        <label>Rating *</label>
        <div className="rating-input">
          {[1, 2, 3, 4, 5].map(star => (
            <FaStar
              key={star}
              className={`star ${star <= (hoveredRating || formData.rating) ? 'active' : ''}`}
              onClick={() => handleRatingClick(star)}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
            />
          ))}
        </div>
        {errors.rating && <span className="error-message">{errors.rating}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="title">Review Title *</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Summarize your experience"
          className={errors.title ? 'error' : ''}
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="comment">Your Review * (Min 20 characters)</label>
        <textarea
          id="comment"
          name="comment"
          value={formData.comment}
          onChange={handleChange}
          rows="5"
          placeholder="Share your experience with this lawyer..."
          className={errors.comment ? 'error' : ''}
        />
        <small>{formData.comment.length} characters</small>
        {errors.comment && <span className="error-message">{errors.comment}</span>}
      </div>

      <button 
        type="submit" 
        className="btn btn-primary"
        disabled={loading}
      >
        {loading ? 'Submitting...' : 'Submit Review'}
      </button>
    </form>
  );
};

// Add both named and default export
export { ReviewForm };
export default ReviewForm;