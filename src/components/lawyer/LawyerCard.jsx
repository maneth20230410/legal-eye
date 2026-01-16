// src/components/lawyer/LawyerCard.jsx
// Displays lawyer information in a card format for listing pages
// Shows photo, name, specialization, rating, and consultation fee

import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaMapMarkerAlt, FaBriefcase } from 'react-icons/fa';
import { formatters } from '../../utils/formatters';
import '../../styles/components/card.css';

const LawyerCard = ({ lawyer }) => {
  const {
    id,
    name,
    specialization,
    location,
    consultationFee,
    rating,
    totalReviews,
    profileImage,
    experience
  } = lawyer;

  return (
    <div className="lawyer-card">
      <div className="lawyer-card-header">
        <img 
          src={profileImage || '/images/default-avatar.png'} 
          alt={name}
          className="lawyer-avatar"
        />
        <div className="lawyer-badge">
          {experience}+ years
        </div>
      </div>

      <div className="lawyer-card-body">
        <h3 className="lawyer-name">{name}</h3>
        
        <div className="lawyer-specialization">
          <FaBriefcase className="icon" />
          <span>{specialization}</span>
        </div>

        <div className="lawyer-location">
          <FaMapMarkerAlt className="icon" />
          <span>{location}</span>
        </div>

        <div className="lawyer-rating">
          <FaStar className="star-icon" />
          <span className="rating-value">{formatters.formatRating(rating)}</span>
          <span className="review-count">({totalReviews} reviews)</span>
        </div>

        <div className="lawyer-fee">
          <span className="fee-label">Consultation Fee:</span>
          <span className="fee-amount">{formatters.formatCurrency(consultationFee)}</span>
        </div>
      </div>

      <div className="lawyer-card-footer">
        <Link to={`/lawyers/${id}`} className="btn btn-primary btn-block">
          View Profile
        </Link>
      </div>
    </div>
  );
};

export default LawyerCard;