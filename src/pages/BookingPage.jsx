// ============================================
// FIXED BookingPage.jsx
// ============================================
// src/pages/BookingPage.jsx

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { lawyerService } from '../services/lawyerService';
import BookingForm from '../components/booking/BookingForm';
import Loader from '../components/common/Loader';

const BookingPage = () => {
  const { lawyerId } = useParams();
  const navigate = useNavigate();
  const [lawyer, setLawyer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLawyer();
  }, [lawyerId]);

  const fetchLawyer = async () => {
    try {
      setLoading(true);
      const response = await lawyerService.getLawyerById(lawyerId);
      setLawyer(response.data);
    } catch (error) {
      toast.error('Failed to load lawyer information');
      navigate('/lawyers');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader text="Loading..." />;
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
    <div className="page-container booking-page">
      <BookingForm lawyerId={lawyerId} lawyerInfo={lawyer} />
    </div>
  );
};

export default BookingPage;
