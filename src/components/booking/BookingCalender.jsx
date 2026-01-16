// src/components/booking/BookingCalendar.jsx
// Calendar view component for visualizing bookings
// Shows bookings on a monthly calendar with status indicators

import React, { useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { formatters } from '../../utils/formatters';

const BookingCalendar = ({ bookings }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    
    return { daysInMonth, firstDayOfMonth };
  };

  const getBookingsForDate = (date) => {
    return bookings.filter(booking => {
      const bookingDate = new Date(booking.dateTime);
      return (
        bookingDate.getDate() === date.getDate() &&
        bookingDate.getMonth() === date.getMonth() &&
        bookingDate.getFullYear() === date.getFullYear()
      );
    });
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const { daysInMonth, firstDayOfMonth } = getDaysInMonth(currentDate);
  const monthName = currentDate.toLocaleString('default', { month: 'long' });
  const year = currentDate.getFullYear();

  const days = [];
  
  // Empty cells for days before the first day of month
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
  }

  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const dayBookings = getBookingsForDate(date);
    const isToday = 
      date.getDate() === new Date().getDate() &&
      date.getMonth() === new Date().getMonth() &&
      date.getFullYear() === new Date().getFullYear();

    days.push(
      <div 
        key={day} 
        className={`calendar-day ${isToday ? 'today' : ''} ${dayBookings.length > 0 ? 'has-bookings' : ''}`}
      >
        <div className="day-number">{day}</div>
        {dayBookings.length > 0 && (
          <div className="day-bookings">
            <span className="booking-count">
              {dayBookings.length} booking{dayBookings.length > 1 ? 's' : ''}
            </span>
            <div className="booking-preview">
              {dayBookings.map(booking => (
                <div key={booking.id} className="booking-item">
                  <span className={`status-dot status-${booking.status}`}></span>
                  <span className="booking-time">
                    {formatters.formatTime(booking.dateTime)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="booking-calendar">
      <div className="calendar-header">
        <h2>{monthName} {year}</h2>
        <div className="calendar-controls">
          <button className="btn btn-secondary btn-sm" onClick={handleToday}>
            Today
          </button>
          <button className="btn btn-icon" onClick={handlePrevMonth}>
            <FaChevronLeft />
          </button>
          <button className="btn btn-icon" onClick={handleNextMonth}>
            <FaChevronRight />
          </button>
        </div>
      </div>

      <div className="calendar-weekdays">
        <div className="weekday">Sun</div>
        <div className="weekday">Mon</div>
        <div className="weekday">Tue</div>
        <div className="weekday">Wed</div>
        <div className="weekday">Thu</div>
        <div className="weekday">Fri</div>
        <div className="weekday">Sat</div>
      </div>

      <div className="calendar-days">
        {days}
      </div>

      <div className="calendar-legend">
        <div className="legend-item">
          <span className="status-dot status-pending"></span>
          Pending
        </div>
        <div className="legend-item">
          <span className="status-dot status-confirmed"></span>
          Confirmed
        </div>
        <div className="legend-item">
          <span className="status-dot status-completed"></span>
          Completed
        </div>
        <div className="legend-item">
          <span className="status-dot status-cancelled"></span>
          Cancelled
        </div>
      </div>
    </div>
  );
};

export default BookingCalendar;