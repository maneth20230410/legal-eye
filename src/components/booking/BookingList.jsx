// src/components/booking/BookingList.jsx
// Displays list of bookings with status and actions
// Allows cancellation and status updates

import React from 'react';
import { toast } from 'react-toastify';
import { FaCalendar, FaClock, FaUser, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { bookingService } from '../../services/bookingService';
import { formatters } from '../../utils/formatters';
import { BOOKING_STATUS } from '../../utils/constants';

const BookingList = ({ bookings, userRole, onStatusUpdate }) => {
  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      await bookingService.cancelBooking(bookingId, 'Cancelled by user');
      toast.success('Booking cancelled successfully');
      onStatusUpdate && onStatusUpdate();
    } catch (error) {
      toast.error('Failed to cancel booking');
    }
  };

  const handleConfirmBooking = async (bookingId) => {
    try {
      await bookingService.updateBookingStatus(bookingId, BOOKING_STATUS.CONFIRMED);
      toast.success('Booking confirmed');
      onStatusUpdate && onStatusUpdate();
    } catch (error) {
      toast.error('Failed to confirm booking');
    }
  };

  const handleCompleteBooking = async (bookingId) => {
    try {
      await bookingService.completeBooking(bookingId);
      toast.success('Booking marked as completed');
      onStatusUpdate && onStatusUpdate();
    } catch (error) {
      toast.error('Failed to complete booking');
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case BOOKING_STATUS.CONFIRMED:
        return 'status-confirmed';
      case BOOKING_STATUS.PENDING:
        return 'status-pending';
      case BOOKING_STATUS.COMPLETED:
        return 'status-completed';
      case BOOKING_STATUS.CANCELLED:
        return 'status-cancelled';
      default:
        return '';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case BOOKING_STATUS.CONFIRMED:
      case BOOKING_STATUS.COMPLETED:
        return <FaCheckCircle />;
      case BOOKING_STATUS.CANCELLED:
        return <FaTimesCircle />;
      default:
        return <FaClock />;
    }
  };

  if (!bookings || bookings.length === 0) {
    return <div className="empty-state">No bookings found</div>;
  }

  return (
    <div className="booking-list">
      {bookings.map(booking => (
        <div key={booking.id} className="booking-card">
          <div className="booking-header">
            <div className={`booking-status ${getStatusClass(booking.status)}`}>
              {getStatusIcon(booking.status)}
              <span>{formatters.formatStatus(booking.status)}</span>
            </div>
            <div className="booking-id">#{booking.id}</div>
          </div>

          <div className="booking-body">
            <div className="booking-info">
              <div className="info-row">
                <FaUser className="icon" />
                <div>
                  <strong>{userRole === 'lawyer' ? 'Client' : 'Lawyer'}:</strong>
                  <p>{userRole === 'lawyer' ? booking.clientName : booking.lawyerName}</p>
                </div>
              </div>

              <div className="info-row">
                <FaCalendar className="icon" />
                <div>
                  <strong>Date & Time:</strong>
                  <p>{formatters.formatDateTime(booking.dateTime)}</p>
                </div>
              </div>

              <div className="info-row">
                <strong>Case Type:</strong>
                <p>{formatters.capitalize(booking.caseType)}</p>
              </div>

              {booking.urgency !== 'normal' && (
                <div className="info-row">
                  <strong>Urgency:</strong>
                  <span className={`urgency-badge urgency-${booking.urgency}`}>
                    {formatters.capitalize(booking.urgency)}
                  </span>
                </div>
              )}

              <div className="info-row">
                <strong>Description:</strong>
                <p className="description">{booking.description}</p>
              </div>

              {booking.consultationFee && (
                <div className="info-row">
                  <strong>Fee:</strong>
                  <p className="fee">{formatters.formatCurrency(booking.consultationFee)}</p>
                </div>
              )}
            </div>

            <div className="booking-actions">
              {userRole === 'lawyer' && booking.status === BOOKING_STATUS.PENDING && (
                <>
                  <button 
                    className="btn btn-success btn-sm"
                    onClick={() => handleConfirmBooking(booking.id)}
                  >
                    Confirm
                  </button>
                  <button 
                    className="btn btn-danger btn-sm"
                    onClick={() => handleCancelBooking(booking.id)}
                  >
                    Decline
                  </button>
                </>
              )}

              {userRole === 'lawyer' && booking.status === BOOKING_STATUS.CONFIRMED && (
                <button 
                  className="btn btn-primary btn-sm"
                  onClick={() => handleCompleteBooking(booking.id)}
                >
                  Mark as Completed
                </button>
              )}

              {userRole === 'client' && 
               (booking.status === BOOKING_STATUS.PENDING || 
                booking.status === BOOKING_STATUS.CONFIRMED) && (
                <button 
                  className="btn btn-danger btn-sm"
                  onClick={() => handleCancelBooking(booking.id)}
                >
                  Cancel Booking
                </button>
              )}
            </div>
          </div>

          <div className="booking-footer">
            <small>
              Booked on {formatters.formatDate(booking.createdAt)}
            </small>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BookingList;