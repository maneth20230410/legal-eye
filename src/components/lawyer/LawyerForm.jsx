// src/components/lawyer/LawyerForm.jsx
// Form for creating or editing lawyer profile
// Handles all lawyer-specific fields with validation

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { lawyerService } from '../../services/lawyerService';
import { LEGAL_SPECIALIZATIONS } from '../../utils/constants';
import { validators, errorMessages } from '../../utils/validators';

const LawyerForm = ({ lawyerId = null, initialData = null }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    location: '',
    consultationFee: '',
    experience: '',
    education: '',
    about: '',
    languages: 'English',
    barCouncilNumber: '',
    practiceAreas: []
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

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

  const handlePracticeAreasChange = (area) => {
    setFormData(prev => ({
      ...prev,
      practiceAreas: prev.practiceAreas.includes(area)
        ? prev.practiceAreas.filter(a => a !== area)
        : [...prev.practiceAreas, area]
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!validators.isRequired(formData.name)) {
      newErrors.name = errorMessages.required;
    }

    if (!validators.isRequired(formData.email)) {
      newErrors.email = errorMessages.required;
    } else if (!validators.isValidEmail(formData.email)) {
      newErrors.email = errorMessages.invalidEmail;
    }

    if (!validators.isRequired(formData.phone)) {
      newErrors.phone = errorMessages.required;
    }

    if (!validators.isRequired(formData.specialization)) {
      newErrors.specialization = errorMessages.required;
    }

    if (!validators.isRequired(formData.location)) {
      newErrors.location = errorMessages.required;
    }

    if (!validators.isRequired(formData.consultationFee)) {
      newErrors.consultationFee = errorMessages.required;
    } else if (!validators.isPositiveNumber(formData.consultationFee)) {
      newErrors.consultationFee = errorMessages.invalidNumber;
    }

    if (!validators.isRequired(formData.experience)) {
      newErrors.experience = errorMessages.required;
    } else if (!validators.isPositiveNumber(formData.experience)) {
      newErrors.experience = errorMessages.invalidNumber;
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

    setLoading(true);
    try {
      if (lawyerId) {
        await lawyerService.updateLawyerProfile(lawyerId, formData);
        toast.success('Profile updated successfully');
      } else {
        await lawyerService.createLawyerProfile(formData);
        toast.success('Profile created successfully');
      }
      navigate('/lawyer/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lawyer-form-container">
      <form className="lawyer-form" onSubmit={handleSubmit}>
        <h2>{lawyerId ? 'Edit Profile' : 'Create Lawyer Profile'}</h2>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={errors.phone ? 'error' : ''}
            />
            {errors.phone && <span className="error-message">{errors.phone}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="barCouncilNumber">Bar Council Number</label>
            <input
              type="text"
              id="barCouncilNumber"
              name="barCouncilNumber"
              value={formData.barCouncilNumber}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="specialization">Primary Specialization *</label>
            <select
              id="specialization"
              name="specialization"
              value={formData.specialization}
              onChange={handleChange}
              className={errors.specialization ? 'error' : ''}
            >
              <option value="">Select specialization</option>
              {LEGAL_SPECIALIZATIONS.map(spec => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>
            {errors.specialization && <span className="error-message">{errors.specialization}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="location">Location *</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="City, Country"
              className={errors.location ? 'error' : ''}
            />
            {errors.location && <span className="error-message">{errors.location}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="experience">Years of Experience *</label>
            <input
              type="number"
              id="experience"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              min="0"
              className={errors.experience ? 'error' : ''}
            />
            {errors.experience && <span className="error-message">{errors.experience}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="consultationFee">Consultation Fee (LKR) *</label>
            <input
              type="number"
              id="consultationFee"
              name="consultationFee"
              value={formData.consultationFee}
              onChange={handleChange}
              min="0"
              className={errors.consultationFee ? 'error' : ''}
            />
            {errors.consultationFee && <span className="error-message">{errors.consultationFee}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="education">Education</label>
          <textarea
            id="education"
            name="education"
            value={formData.education}
            onChange={handleChange}
            rows="3"
            placeholder="List your degrees and institutions (comma separated)"
          />
        </div>

        <div className="form-group">
          <label htmlFor="languages">Languages Spoken</label>
          <input
            type="text"
            id="languages"
            name="languages"
            value={formData.languages}
            onChange={handleChange}
            placeholder="e.g., English, Sinhala, Tamil"
          />
        </div>

        <div className="form-group">
          <label>Practice Areas</label>
          <div className="checkbox-group">
            {LEGAL_SPECIALIZATIONS.map(area => (
              <label key={area} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.practiceAreas.includes(area)}
                  onChange={() => handlePracticeAreasChange(area)}
                />
                {area}
              </label>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="about">About</label>
          <textarea
            id="about"
            name="about"
            value={formData.about}
            onChange={handleChange}
            rows="5"
            placeholder="Tell clients about yourself, your experience, and approach..."
          />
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
            disabled={loading}
          >
            {loading ? 'Saving...' : lawyerId ? 'Update Profile' : 'Create Profile'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default LawyerForm;