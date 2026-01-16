// src/components/booking/BookingForm.jsx
// Form for booking appointments with lawyers
// Includes date selection, time slot selection, and case details

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaCalendar, FaClock, FaFileAlt } from 'react-icons/fa';
import { bookingService } from '../../services/bookingService';
import { lawyerService } from '../../services/lawyerService';
import { validators, errorMessages } from '../../utils/validators';
import { formatters } from '../../utils/formatters';
import Loader from '../common/Loader';

const BookingForm = ({ lawyerId, lawyerInfo }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [formData, setFormData] = useState({
    date: '',
    timeSlot: '',
    caseType: '',
    description: '',
    urgency: 'normal'
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (formData.date) {
      fetchAvailableSlots(formData.date);
    }
  }, [formData.date]);

  const fetchAvailableSlots = async (date) => {
    try {
      const response = await lawyerService.getLawyerAvailability(lawyerId, date);
      setAvailableSlots(response.data.slots || []);
    } catch (error) {
      console.error('Failed to fetch availability:', error);
      setAvailableSlots([]);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!validators.isRequired(formData.date)) {
      newErrors.date = errorMessages.required;
    } else if (!validators.isFutureDate(formData.date)) {
      newErrors.date = errorMessages.invalidDate;
    }

    if (!validators.isRequired(formData.timeSlot)) {
      newErrors.timeSlot = errorMessages.required;
    }

    if (!validators.isRequired(formData.caseType)) {
      newErrors.caseType = errorMessages.required;
    }

    if (!validators.isRequired(formData.description)) {
      newErrors.description = errorMessages.required;
    } else if (!validators.minLength(formData.description, 20)) {
      newErrors.description = errorMessages.minLength(20);
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    try {
      setLoading(true);
      const bookingData = {
        lawyerId,
        ...formData,
        dateTime: `${formData.date} ${formData.timeSlot}`
      };

      await bookingService.createBooking(bookingData);
      toast.success('Booking request submitted successfully!');
      navigate('/client/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create booking');
    } finally {
      setLoading(false);
    }
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <div className="booking-form-container">
      <div className="booking-header">
        <h2>Book Appointment</h2>
        {lawyerInfo && (
          <div className="lawyer-summary">
            <h3>{lawyerInfo.name}</h3>
            <p>{lawyerInfo.specialization}</p>
            <p className="fee">Consultation Fee: {formatters.formatCurrency(lawyerInfo.consultationFee)}</p>
          </div>
        )}
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="date">
            <FaCalendar /> Select Date *
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={getTomorrowDate()}
            className={errors.date ? 'error' : ''}
          />
          {errors.date && <span className="error-message">{errors.date}</span>}
        </div>

        {formData.date && (
          <div className="form-group">
            <label htmlFor="timeSlot">
              <FaClock /> Select Time Slot *
            </label>
            {availableSlots.length > 0 ? (
              <div className="time-slots-grid">
                {availableSlots.map(slot => (
                  <label 
                    key={slot} 
                    className={`time-slot-option ${formData.timeSlot === slot ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="timeSlot"
                      value={slot}
                      checked={formData.timeSlot === slot}
                      onChange={handleChange}
                    />
                    <span>{slot}</span>
                  </label>
                ))}
              </div>
            ) : (
              <p className="no-slots-message">No available slots for this date</p>
            )}
            {errors.timeSlot && <span className="error-message">{errors.timeSlot}</span>}
          </div>
        )}

        <div className="form-group">
          <label htmlFor="caseType">
            <FaFileAlt /> Case Type *
          </label>
          <select
            id="caseType"
            name="caseType"
            value={formData.caseType}
            onChange={handleChange}
            className={errors.caseType ? 'error' : ''}
          >
            <option value="">Select case type</option>
            <option value="criminal">Criminal Law</option>
            <option value="civil">Civil Law</option>
            <option value="family">Family Law</option>
            <option value="corporate">Corporate Law</option>
            <option value="property">Property/Real Estate</option>
            <option value="immigration">Immigration</option>
            <option value="other">Other</option>
          </select>
          {errors.caseType && <span className="error-message">{errors.caseType}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="urgency">Urgency Level</label>
          <select
            id="urgency"
            name="urgency"
            value={formData.urgency}
            onChange={handleChange}
          >
            <option value="normal">Normal</option>
            <option value="urgent">Urgent</option>
            <option value="emergency">Emergency</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">
            Case Description * (Minimum 20 characters)
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            placeholder="Please provide details about your case..."
            className={errors.description ? 'error' : ''}
          />
          <small>{formData.description.length} characters</small>
          {errors.description && <span className="error-message">{errors.description}</span>}
        </div>

        <div className="booking-summary">
          <h3>Booking Summary</h3>
          <div className="summary-item">
            <span>Lawyer:</span>
            <strong>{lawyerInfo?.name}</strong>
          </div>
          {formData.date && (
            <div className="summary-item">
              <span>Date:</span>
              <strong>{formatters.formatDate(formData.date)}</strong>
            </div>
          )}
          {formData.timeSlot && (
            <div className="summary-item">
              <span>Time:</span>
              <strong>{formData.timeSlot}</strong>
            </div>
          )}
          <div className="summary-item">
            <span>Consultation Fee:</span>
            <strong>{formatters.formatCurrency(lawyerInfo?.consultationFee)}</strong>
          </div>
        </div>

        <div className="form-actions">
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading || availableSlots.length === 0}
          >
            {loading ? 'Submitting...' : 'Confirm Booking'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;