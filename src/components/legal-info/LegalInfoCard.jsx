// src/components/legal-info/LegalInfoCard.jsx
// Card component for displaying legal article preview

import React from 'react';
import { Link } from 'react-router-dom';
import { FaBookOpen, FaClock } from 'react-icons/fa';
import { formatters } from '../../utils/formatters';

const LegalInfoCard = ({ article }) => {
  const {
    id,
    title,
    category,
    summary,
    readTime,
    createdAt,
    views
  } = article;

  return (
    <div className="legal-info-card">
      <div className="card-category">{category}</div>
      
      <h3 className="card-title">
        <Link to={`/legal-info/${id}`}>{title}</Link>
      </h3>

      <p className="card-summary">
        {formatters.truncate(summary, 150)}
      </p>

      <div className="card-footer">
        <div className="card-meta">
          <span className="meta-item">
            <FaClock /> {readTime || 5} min read
          </span>
          <span className="meta-item">
            <FaBookOpen /> {views || 0} views
          </span>
        </div>
        <small className="card-date">
          {formatters.formatDate(createdAt)}
        </small>
      </div>

      <Link to={`/legal-info/${id}`} className="btn btn-primary btn-block">
        Read More
      </Link>
    </div>
  );
};

export default LegalInfoCard;