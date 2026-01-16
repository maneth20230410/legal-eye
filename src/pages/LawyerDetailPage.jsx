// ============================================
// LawyerDetailPage.jsx - WITH CSS IMPORT
// ============================================
// src/pages/LawyerDetailPage.jsx

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { lawyerService } from '../services/lawyerService';
import { useAuth } from '../hooks/useAuth';
import LawyerProfile from '../components/lawyer/LawyerProfile';
import { ReviewList } from '../components/review/ReviewList';
import Loader from '../components/common/Loader';

// CSS Import (uses same styles as LawyerListPage)
import '../styles/pages/find-lawyers.css';

const LawyerDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [lawyer, setLawyer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    fetchLawyer();
  }, [id]);

  const fetchLawyer = async () => {
    try {
      setLoading(true);
      const response = await lawyerService.getLawyerById(id);
      setLawyer(response.data);
    } catch (error) {
      toast.error('Failed to load lawyer profile');
      navigate('/lawyers');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader text="Loading lawyer profile..." />;
  }

  if (!lawyer) {
    return (
      <div className="empty-state">
        <h2>Lawyer Not Found</h2>
        <button onClick={() => navigate('/lawyers')} className="btn btn-primary">
          Back to Lawyers
        </button>
      </div>
    );
  }

  return (
    <div className="page-container lawyer-detail-page">
      <LawyerProfile lawyer={lawyer} isOwnProfile={user?.id === lawyer.id} />

      <div className="detail-tabs">
        <button 
          className={activeTab === 'profile' ? 'tab-active' : 'tab'}
          onClick={() => setActiveTab('profile')}
        >
          About
        </button>
        <button 
          className={activeTab === 'reviews' ? 'tab-active' : 'tab'}
          onClick={() => setActiveTab('reviews')}
        >
          Reviews ({lawyer.totalReviews || 0})
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'reviews' && (
          <ReviewList lawyerId={id} />
        )}
      </div>
    </div>
  );
};

export default LawyerDetailPage;