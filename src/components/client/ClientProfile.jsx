// src/components/client/ClientProfile.jsx
// Client profile view and edit component
// Allows clients to update their personal information

import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { FaEdit, FaSave, FaTimes } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';
import { authService } from '../../services/authService';
import { validators, errorMessages } from '../../utils/validators';

const ClientProfile = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || ''
  });
  const [errors, setErrors] = useState({});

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

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: user?.address || ''
    });
    setErrors({});
    setIsEditing(false);
  };

  const handleSave = async () => {
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    try {
      setLoading(true);
      await authService.updateProfile(user.id, formData);
      updateUser(formData);
      toast.success('Profile updated successfully');
      setIsEditing(false);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="client-profile">
      <div className="profile-header">
        <h1>My Profile</h1>
        {!isEditing ? (
          <button className="btn btn-primary" onClick={handleEdit}>
            <FaEdit /> Edit Profile
          </button>
        ) : (
          <div className="btn-group">
            <button 
              className="btn btn-secondary" 
              onClick={handleCancel}
              disabled={loading}
            >
              <FaTimes /> Cancel
            </button>
            <button 
              className="btn btn-primary" 
              onClick={handleSave}
              disabled={loading}
            >
              <FaSave /> {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        )}
      </div>

      <div className="profile-content">
        <div className="profile-section">
          <h2>Personal Information</h2>
          
          <div className="form-group">
            <label>Full Name</label>
            {isEditing ? (
              <>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? 'error' : ''}
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </>
            ) : (
              <p className="profile-value">{user?.name}</p>
            )}
          </div>

          <div className="form-group">
            <label>Email Address</label>
            {isEditing ? (
              <>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </>
            ) : (
              <p className="profile-value">{user?.email}</p>
            )}
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            {isEditing ? (
              <>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={errors.phone ? 'error' : ''}
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </>
            ) : (
              <p className="profile-value">{user?.phone}</p>
            )}
          </div>

          <div className="form-group">
            <label>Address</label>
            {isEditing ? (
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows="3"
              />
            ) : (
              <p className="profile-value">{user?.address || 'Not provided'}</p>
            )}
          </div>

          <div className="form-group">
            <label>Account Type</label>
            <p className="profile-value">{user?.role === 'client' ? 'Client' : 'Lawyer'}</p>
          </div>

          <div className="form-group">
            <label>Member Since</label>
            <p className="profile-value">
              {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientProfile;