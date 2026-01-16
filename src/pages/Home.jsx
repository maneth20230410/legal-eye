// ============================================
// FIXED Home.jsx
// ============================================
// src/pages/Home.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaCalendar, FaStar, FaBook } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Find the Right Lawyer for Your Case</h1>
          <p>Connect with experienced legal professionals, book appointments, and access legal information</p>
          <div className="hero-buttons">
            <Link to="/lawyers" className="btn btn-primary">Find Lawyers</Link>
            <Link to="/register" className="btn btn-secondary">Get Started</Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Legal Eye?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <FaSearch className="feature-icon" />
            <h3>Find Lawyers</h3>
            <p>Search for lawyers by specialization, location, and ratings</p>
          </div>
          <div className="feature-card">
            <FaCalendar className="feature-icon" />
            <h3>Easy Booking</h3>
            <p>Schedule appointments with your preferred lawyer online</p>
          </div>
          <div className="feature-card">
            <FaStar className="feature-icon" />
            <h3>Verified Reviews</h3>
            <p>Read authentic reviews from real clients</p>
          </div>
          <div className="feature-card">
            <FaBook className="feature-icon" />
            <h3>Legal Information</h3>
            <p>Access comprehensive legal knowledge base</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Search</h3>
            <p>Find lawyers based on your requirements</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Review</h3>
            <p>Check profiles, ratings, and reviews</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Book</h3>
            <p>Schedule an appointment at your convenience</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;