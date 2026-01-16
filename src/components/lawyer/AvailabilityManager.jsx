// src/components/lawyer/AvailabilityManager.jsx
// Component for lawyers to set their available time slots
// Allows selecting days and time slots for appointments

import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { lawyerService } from '../../services/lawyerService';
import { useAuth } from '../../hooks/useAuth';
import { TIME_SLOTS } from '../../utils/constants';
import Loader from '../common/Loader';

const AvailabilityManager = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [availability, setAvailability] = useState({
    monday: [],
    tuesday: [],
    wednesday: [],
    thursday: [],
    friday: [],
    saturday: [],
    sunday: []
  });

  const daysOfWeek = [
    'monday', 'tuesday', 'wednesday', 'thursday', 
    'friday', 'saturday', 'sunday'
  ];

  useEffect(() => {
    fetchAvailability();
  }, []);

  const fetchAvailability = async () => {
    try {
      setLoading(true);
      const response = await lawyerService.getLawyerAvailability(user.id);
      if (response.data && response.data.availability) {
        setAvailability(response.data.availability);
      }
    } catch (error) {
      console.error('Failed to load availability:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTimeSlotToggle = (day, timeSlot) => {
    setAvailability(prev => ({
      ...prev,
      [day]: prev[day].includes(timeSlot)
        ? prev[day].filter(slot => slot !== timeSlot)
        : [...prev[day], timeSlot]
    }));
  };

  const handleSelectAllDay = (day) => {
    const allSelected = availability[day].length === TIME_SLOTS.length;
    setAvailability(prev => ({
      ...prev,
      [day]: allSelected ? [] : [...TIME_SLOTS]
    }));
  };

  const handleClearAll = () => {
    const emptyAvailability = {};
    daysOfWeek.forEach(day => {
      emptyAvailability[day] = [];
    });
    setAvailability(emptyAvailability);
  };

  const handleSaveAvailability = async () => {
    try {
      setSaving(true);
      await lawyerService.setAvailability(user.id, { availability });
      toast.success('Availability updated successfully');
    } catch (error) {
      toast.error('Failed to update availability');
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loader text="Loading availability..." />;
  }

  return (
    <div className="availability-manager">
      <div className="availability-header">
        <h2>Manage Your Availability</h2>
        <p>Select the time slots when you're available for appointments</p>
      </div>

      <div className="availability-actions">
        <button 
          className="btn btn-secondary"
          onClick={handleClearAll}
        >
          Clear All
        </button>
        <button 
          className="btn btn-primary"
          onClick={handleSaveAvailability}
          disabled={saving}
        >
          {saving ? 'Saving...' : 'Save Availability'}
        </button>
      </div>

      <div className="availability-grid">
        {daysOfWeek.map(day => (
          <div key={day} className="day-section">
            <div className="day-header">
              <h3>{day.charAt(0).toUpperCase() + day.slice(1)}</h3>
              <button
                className="btn-link"
                onClick={() => handleSelectAllDay(day)}
              >
                {availability[day].length === TIME_SLOTS.length 
                  ? 'Deselect All' 
                  : 'Select All'}
              </button>
            </div>

            <div className="time-slots">
              {TIME_SLOTS.map(slot => (
                <label key={slot} className="time-slot">
                  <input
                    type="checkbox"
                    checked={availability[day].includes(slot)}
                    onChange={() => handleTimeSlotToggle(day, slot)}
                  />
                  <span className={availability[day].includes(slot) ? 'selected' : ''}>
                    {slot}
                  </span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="availability-footer">
        <button 
          className="btn btn-primary btn-large"
          onClick={handleSaveAvailability}
          disabled={saving}
        >
          {saving ? 'Saving...' : 'Save Availability'}
        </button>
      </div>
    </div>
  );
};

export default AvailabilityManager;