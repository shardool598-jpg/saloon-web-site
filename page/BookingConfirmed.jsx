import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./BookingConfirmed.css";

const BookingConfirmed = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { service, expert, date, slot } = location.state || {};

  const serviceName = service?.name || "Hair Cut";
  const expertName = expert?.name || "Vikram Bhut";
  const bookingDate = date || "MONDAY 16 FEB";
  const bookingSlot = slot || "8:00 am";

  const handleDone = () => {
    navigate("/BookingConfirmed.jsx");
  };

  return (
    <div className="booking-confirmed">
      {/* Logo */}
      <div className="booking-confirmed__logo-wrap">
      <img src="/lumiere.png" alt="" />

      </div>

      {/* Confirmation Text */}
      <div className="booking-confirmed__message">
        <p className="booking-confirmed__line1">Booking Confirmed</p>
        <p className="booking-confirmed__line2">
          {serviceName} by {expertName}
        </p>
        <p className="booking-confirmed__line3">at</p>
        <p className="booking-confirmed__datetime">
          {bookingDate} {bookingSlot}
        </p>
      </div>

      {/* Bottom section */}
      <div className="booking-confirmed__footer">
        <p className="booking-confirmed__note">
          NOTE: PLEASE VISIT THE SALON 10 MINUTE BEFORE SELECTED SLOT
        </p>
        <button className="booking-confirmed__done-btn" onClick={handleDone}>
          Done
        </button>
      </div>
    </div>
  );
};

export default BookingConfirmed;
