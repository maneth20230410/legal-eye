// src/components/lawyer/LawyerDashboard.jsx
// Main dashboard for lawyers to manage their profile and bookings
// Shows statistics, upcoming appointments, and quick actions

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { 
  FaCalendarCheck, 
  FaStar, 
  FaUsers, 
  FaDollarSign,
  FaClock,
  FaEdit
} from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';
import { lawyerService } from '../../services/lawyerService';
import { bookingService } from '../../services/bookingService';
import Loader from '../common/Loader';
import BookingList from '../booking/BookingList';

const LawyerDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [upcomingBookings, setUpcomingBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch lawyer statistics
      const statsResponse = await lawyerService.getLawyerStats(user.id);
      setStats(statsResponse.data);

      // Fetch upcoming bookings
      const bookingsResponse = await bookingService.getLawyerBookings(user.id);
      const upcoming = bookingsResponse.data.filter(
        booking => booking.status === 'confirmed' || booking.status === 'pending'
      );
      setUpcomingBookings(upcoming);
      
    } catch (error) {
      toast.error('Failed to load dashboard data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader text="Loading dashboard..." />;
  }

  return (
    <div className="lawyer-dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Welcome back, {user.name}!</h1>
          <p className="dashboard-subtitle">Manage your profile and appointments</p>
        </div>
        <Link to="/lawyer/profile/edit" className="btn btn-primary">
          <FaEdit /> Edit Profile
        </Link>
      </div>

      {/* Statistics Cards */}
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon stat-icon-primary">
            <FaCalendarCheck />
          </div>
          <div className="stat-content">
            <h3>{stats?.totalBookings || 0}</h3>
            <p>Total Bookings</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon-warning">
            <FaClock />
          </div>
          <div className="stat-content">
            <h3>{stats?.pendingBookings || 0}</h3>
            <p>Pending</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon-success">
            <FaUsers />
          </div>
          <div className="stat-content">
            <h3>{stats?.totalClients || 0}</h3>
            <p>Total Clients</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon-info">
            <FaStar />
          </div>
          <div className="stat-content">
            <h3>{stats?.averageRating?.toFixed(1) || '0.0'}</h3>
            <p>Average Rating</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon-accent">
            <FaDollarSign />
          </div>
          <div className="stat-content">
            <h3>{stats?.monthlyEarnings || 0}</h3>
            <p>This Month</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="dashboard-section">
        <h2>Quick Actions</h2>
        <div className="quick-actions">
          <Link to="/lawyer/availability" className="action-card">
            <FaCalendarCheck className="action-icon" />
            <h3>Manage Availability</h3>
            <p>Set your working hours and time slots</p>
          </Link>
          <Link to="/lawyer/profile" className="action-card">
            <FaEdit className="action-icon" />
            <h3>Update Profile</h3>
            <p>Keep your information up to date</p>
          </Link>
          <Link to="/lawyer/reviews" className="action-card">
            <FaStar className="action-icon" />
            <h3>View Reviews</h3>
            <p>See what clients are saying</p>
          </Link>
        </div>
      </div>

      {/* Upcoming Appointments */}
      <div className="dashboard-section">
        <div className="section-header">
          <h2>Upcoming Appointments</h2>
          <Link to="/lawyer/bookings" className="view-all-link">
            View All
          </Link>
        </div>
        {upcomingBookings.length > 0 ? (
          <BookingList 
            bookings={upcomingBookings} 
            userRole="lawyer"
            onStatusUpdate={fetchDashboardData}
          />
        ) : (
          <div className="empty-state">
            <p>No upcoming appointments</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LawyerDashboard;