// src/components/lawyer/LawyerProfile.jsx
// Displays comprehensive lawyer profile with all details
// Shows education, experience, specializations, and contact info

import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaStar, 
  FaMapMarkerAlt, 
  FaBriefcase, 
  FaPhone, 
  FaEnvelope,
  FaGraduationCap,
  FaCalendarAlt
} from 'react-icons/fa';
import { formatters } from '../../utils/formatters';
import RatingDisplay from '../review/RatingDisplay';

const LawyerProfile = ({ lawyer, isOwnProfile = false }) => {
  const {
    id,
    name,
    email,
    phone,
    specialization,
    location,
    consultationFee,
    rating,
    totalReviews,
    profileImage,
    experience,
    education,
    about,
    languages,
    barCouncilNumber,
    practiceAreas
  } = lawyer;

  return (
    <div className="lawyer-profile">
      <div className="profile-header">
        <div className="profile-image-container">
          <img 
            src={profileImage || '/images/default-avatar.png'} 
            alt={name}
            className="profile-image-large"
          />
        </div>

        <div className="profile-header-info">
          <h1>{name}</h1>
          <p className="profile-specialization">
            <FaBriefcase /> {specialization}
          </p>
          <p className="profile-location">
            <FaMapMarkerAlt /> {location}
          </p>
          
          <div className="profile-rating">
            <RatingDisplay rating={rating} />
            <span className="review-count">({totalReviews} reviews)</span>
          </div>

          {!isOwnProfile && (
            <div className="profile-actions">
              <Link to={`/booking/${id}`} className="btn btn-primary">
                Book Appointment
              </Link>
            </div>
          )}
        </div>

        <div className="profile-fee-card">
          <h3>Consultation Fee</h3>
          <p className="fee-amount-large">{formatters.formatCurrency(consultationFee)}</p>
          <p className="fee-duration">per session</p>
        </div>
      </div>

      <div className="profile-content">
        <div className="profile-section">
          <h2>About</h2>
          <p className="about-text">{about || 'No information provided.'}</p>
        </div>

        <div className="profile-section">
          <h2>Experience</h2>
          <div className="info-item">
            <FaCalendarAlt className="info-icon" />
            <span>{experience} years of practice</span>
          </div>
        </div>

        <div className="profile-section">
          <h2>Education</h2>
          <div className="info-item">
            <FaGraduationCap className="info-icon" />
            <div>
              {education ? education.split(',').map((edu, index) => (
                <p key={index}>{edu.trim()}</p>
              )) : <p>No information provided</p>}
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h2>Practice Areas</h2>
          <div className="practice-areas">
            {practiceAreas && practiceAreas.length > 0 ? (
              practiceAreas.map((area, index) => (
                <span key={index} className="practice-area-badge">{area}</span>
              ))
            ) : (
              <p>No practice areas specified</p>
            )}
          </div>
        </div>

        <div className="profile-section">
          <h2>Languages</h2>
          <p>{languages || 'English'}</p>
        </div>

        <div className="profile-section">
          <h2>Bar Council Number</h2>
          <p>{barCouncilNumber || 'Not provided'}</p>
        </div>

        <div className="profile-section">
          <h2>Contact Information</h2>
          <div className="contact-info">
            <div className="info-item">
              <FaPhone className="info-icon" />
              <span>{formatters.formatPhone(phone)}</span>
            </div>
            <div className="info-item">
              <FaEnvelope className="info-icon" />
              <span>{email}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LawyerProfile;