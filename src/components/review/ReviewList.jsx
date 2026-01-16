// ============================================
// FIXED ReviewList.jsx
// ============================================
// src/components/review/ReviewList.jsx

import React, { useState, useEffect } from 'react';
import { reviewService } from '../../services/reviewService';
import { formatters } from '../../utils/formatters';
import RatingDisplay from './RatingDisplay';
import Loader from '../common/Loader';

const ReviewList = ({ lawyerId }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, [lawyerId, page]);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await reviewService.getLawyerReviews(lawyerId, { page, limit: 10 });
      
      if (page === 1) {
        setReviews(response.data.reviews);
      } else {
        setReviews(prev => [...prev, ...response.data.reviews]);
      }
      
      setHasMore(response.data.hasMore);
    } catch (error) {
      console.error('Failed to fetch reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = () => {
    setPage(prev => prev + 1);
  };

  if (loading && page === 1) {
    return <Loader text="Loading reviews..." />;
  }

  if (reviews.length === 0) {
    return (
      <div className="empty-state">
        <p>No reviews yet. Be the first to review this lawyer!</p>
      </div>
    );
  }

  return (
    <div className="review-list">
      {reviews.map(review => (
        <div key={review.id} className="review-card">
          <div className="review-header">
            <div className="reviewer-info">
              <div className="reviewer-avatar">
                {formatters.getInitials(review.clientName)}
              </div>
              <div>
                <h4>{review.clientName}</h4>
                <small>{formatters.formatDate(review.createdAt)}</small>
              </div>
            </div>
            <RatingDisplay rating={review.rating} />
          </div>

          <div className="review-body">
            <h3 className="review-title">{review.title}</h3>
            <p className="review-comment">{review.comment}</p>
          </div>

          {review.response && (
            <div className="lawyer-response">
              <strong>Lawyer's Response:</strong>
              <p>{review.response}</p>
              <small>{formatters.formatDate(review.responseDate)}</small>
            </div>
          )}
        </div>
      ))}

      {hasMore && (
        <div className="load-more-container">
          <button 
            className="btn btn-secondary"
            onClick={handleLoadMore}
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Load More Reviews'}
          </button>
        </div>
      )}
    </div>
  );
};

// Add both named and default export
export { ReviewList };
export default ReviewList;