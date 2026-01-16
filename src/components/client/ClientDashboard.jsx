// src/components/client/ClientDashboard.jsx
// Main dashboard for clients to view bookings and profile
// Shows upcoming appointments and booking history

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { 
  FaCalendarAlt, 
  FaHistory, 
  FaSearch, 
  FaUserCircle 
} from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';
import { bookingService } from '../../services/bookingService';
import Loader from '../common/Loader';
import BookingList from '../booking/BookingList';

const ClientDashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('upcoming');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await bookingService.getMyBookings();
      setBookings(response.data);
    } catch (error) {
      toast.error('Failed to load bookings');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const upcomingBookings = bookings.filter(
    booking => booking.status === 'confirmed' || booking.status === 'pending'
  );

  const pastBookings = bookings.filter(
    booking => booking.status === 'completed' || booking.status === 'cancelled'
  );

  if (loading) {
    return <Loader text="Loading dashboard..." />;
  }

  return (
    <div className="client-dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Welcome, {user.name}!</h1>
          <p className="dashboard-subtitle">Manage your appointments and find lawyers</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="dashboard-section">
        <h2>Quick Actions</h2>
        <div className="quick-actions">
          <Link to="/lawyers" className="action-card">
            <FaSearch className="action-icon" />
            <h3>Find Lawyers</h3>
            <p>Search for lawyers by specialization</p>
          </Link>
          <Link to="/legal-info" className="action-card">
            <FaUserCircle className="action-icon" />
            <h3>Legal Information</h3>
            <p>Browse legal articles and guides</p>
          </Link>
          <Link to="/client/profile" className="action-card">
            <FaUserCircle className="action-icon" />
            <h3>My Profile</h3>
            <p>Update your personal information</p>
          </Link>
        </div>
      </div>

      {/* Statistics */}
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon stat-icon-primary">
            <FaCalendarAlt />
          </div>
          <div className="stat-content">
            <h3>{upcomingBookings.length}</h3>
            <p>Upcoming Appointments</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon-info">
            <FaHistory />
          </div>
          <div className="stat-content">
            <h3>{pastBookings.length}</h3>
            <p>Past Appointments</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon-success">
            <FaCalendarAlt />
          </div>
          <div className="stat-content">
            <h3>{bookings.length}</h3>
            <p>Total Bookings</p>
          </div>
        </div>
      </div>

      {/* Appointments Section */}
      <div className="dashboard-section">
        <div className="section-tabs">
          <button 
            className={activeTab === 'upcoming' ? 'tab-active' : 'tab'}
            onClick={() => setActiveTab('upcoming')}
          >
            Upcoming Appointments ({upcomingBookings.length})
          </button>
          <button 
            className={activeTab === 'past' ? 'tab-active' : 'tab'}
            onClick={() => setActiveTab('past')}
          >
            Past Appointments ({pastBookings.length})
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'upcoming' ? (
            upcomingBookings.length > 0 ? (
              <BookingList 
                bookings={upcomingBookings} 
                userRole="client"
                onStatusUpdate={fetchBookings}
              />
            ) : (
              <div className="empty-state">
                <FaCalendarAlt className="empty-icon" />
                <h3>No Upcoming Appointments</h3>
                <p>You don't have any scheduled appointments yet.</p>
                <Link to="/lawyers" className="btn btn-primary">
                  Find a Lawyer
                </Link>
              </div>
            )
          ) : (
            pastBookings.length > 0 ? (
              <BookingList 
                bookings={pastBookings} 
                userRole="client"
                onStatusUpdate={fetchBookings}
              />
            ) : (
              <div className="empty-state">
                <FaHistory className="empty-icon" />
                <h3>No Past Appointments</h3>
                <p>Your appointment history will appear here.</p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;