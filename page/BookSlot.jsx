import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./BookSlot.css";

const BookSlot = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Pull real data passed from ServiceDetail, fall back to placeholders
  const { service, expert } = location.state || {};

  const serviceName = service?.name || "Hair Cut";
  const serviceImg = service?.img || "/hair.jpg";
  const expertName = expert?.name || "Vikram";
  const expertImg = expert?.img || "/Rectangle 78.png";

  const [selectedDate, setSelectedDate] = useState("19");
  const [selectedSlot, setSelectedSlot] = useState(null);

  

  const handleBack = () => {
    
    navigate(-1);
  };

  const handleProceed = () => {
    // TODO: navigate to confirmation or payment screen
    navigate("/BookingConfirmed");
  };

  return (
    <div className="book-slot1">
      {/* Header */}
      <div className="book-slot__header">
        <button className="book-slot__back-btn" onClick={handleBack} aria-label="Go back">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <h1 className="book-slot__title">book slot</h1>
      </div>

      {/* Selected Service */}
      <h2 className="book-slot__section-heading">selected servive</h2>

      <div className="book-slot__selection">
        <div className="book-slot__selection-item">
          <img
            className="book-slot__selection-img1"
            src="/hair.jpg"
            alt={serviceName}
            style={{ borderRadius: 0 }}
          />
          <p className="book-slot__selection-label">{serviceName}</p>
        </div>

        <div className="book-slot__by-wrap">
          <svg
            className="book-slot__by-arrow"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 6l6 6-6 6" />
          </svg>
          <span className="book-slot__by">by</span>
        </div>

        <div className="book-slot__selection-item">
          <img className="book-slot__selection-img" src={expertImg} alt={expertName} />
          <p className="book-slot__selection-label">{expertName}</p>
        </div>
      </div>

      <div className="book-slot__divider"></div>

      {/* Select Slot */}
      <h2 className="book-slot__section-heading">select slot</h2>

      <div className="book-slot__dates">
        <button
          className={`book-slot__date-card ${selectedDate === "19" ? "book-slot__date-card--active" : ""}`}
          onClick={() => setSelectedDate("19")}
        >
          <span className="book-slot__date-day">MON</span>
          <span className="book-slot__date-num">19</span>
          <span className="book-slot__date-month">FEB</span>
        </button>

        <button
          className={`book-slot__date-card ${selectedDate === "20" ? "book-slot__date-card--active" : ""}`}
          onClick={() => setSelectedDate("20")}
        >
          <span className="book-slot__date-day">TUE</span>
          <span className="book-slot__date-num">20</span>
          <span className="book-slot__date-month">FEB</span>
        </button>

        <button
          className={`book-slot__date-card ${selectedDate === "21" ? "book-slot__date-card--active" : ""}`}
          onClick={() => setSelectedDate("21")}
        >
          <span className="book-slot__date-day">WED</span>
          <span className="book-slot__date-num">21</span>
          <span className="book-slot__date-month">FEB</span>
        </button>

        <button
          className={`book-slot__date-card ${selectedDate === "22" ? "book-slot__date-card--active" : ""}`}
          onClick={() => setSelectedDate("22")}
        >
          <span className="book-slot__date-day">THU</span>
          <span className="book-slot__date-num">22</span>
          <span className="book-slot__date-month">FEB</span>
        </button>

        <button
          className={`book-slot__date-card ${selectedDate === "23" ? "book-slot__date-card--active" : ""}`}
          onClick={() => setSelectedDate("23")}
        >
          <span className="book-slot__date-day">FRI</span>
          <span className="book-slot__date-num">23</span>
          <span className="book-slot__date-month">FEB</span>
        </button>

        <button
          className={`book-slot__date-card ${selectedDate === "24" ? "book-slot__date-card--active" : ""}`}
          onClick={() => setSelectedDate("24")}
        >
          <span className="book-slot__date-day">SAT</span>
          <span className="book-slot__date-num">24</span>
          <span className="book-slot__date-month">FEB</span>
        </button>

        <button
          className={`book-slot__date-card ${selectedDate === "25" ? "book-slot__date-card--active" : ""}`}
          onClick={() => setSelectedDate("25")}
        >
          <span className="book-slot__date-day">SUN</span>
          <span className="book-slot__date-num">25</span>
          <span className="book-slot__date-month">FEB</span>
        </button>
      </div>

      <div className="book-slot__times">
        {/* Row 1 */}
        <button
          className={`book-slot__time-btn ${selectedSlot === "r1-0" ? "book-slot__time-btn--active" : ""}`}
          onClick={() => setSelectedSlot("r1-0")}
        >
          7:00am
        </button>
        <button
          className={`book-slot__time-btn ${selectedSlot === "r1-1" ? "book-slot__time-btn--active" : ""}`}
          onClick={() => setSelectedSlot("r1-1")}
        >
          7:30am
        </button>
        <button
          className={`book-slot__time-btn ${selectedSlot === "r1-2" ? "book-slot__time-btn--active" : ""}`}
          onClick={() => setSelectedSlot("r1-2")}
        >
          8:00am
        </button>
        <button
          className={`book-slot__time-btn ${selectedSlot === "r1-3" ? "book-slot__time-btn--active" : ""}`}
          onClick={() => setSelectedSlot("r1-3")}
        >
          8:30am
        </button>

        {/* Row 2 */}
        <button
          className={`book-slot__time-btn ${selectedSlot === "r2-0" ? "book-slot__time-btn--active" : ""}`}
          onClick={() => setSelectedSlot("r2-0")}
        >
          7:00am
        </button>
        <button
          className={`book-slot__time-btn ${selectedSlot === "r2-1" ? "book-slot__time-btn--active" : ""}`}
          onClick={() => setSelectedSlot("r2-1")}
        >
          7:30am
        </button>
        <button
          className={`book-slot__time-btn ${selectedSlot === "r2-2" ? "book-slot__time-btn--active" : ""}`}
          onClick={() => setSelectedSlot("r2-2")}
        >
          8:00am
        </button>
        <button
          className={`book-slot__time-btn ${selectedSlot === "r2-3" ? "book-slot__time-btn--active" : ""}`}
          onClick={() => setSelectedSlot("r2-3")}
        >
          8:30am
        </button>

        {/* Row 3 */}
        <button
          className={`book-slot__time-btn ${selectedSlot === "r3-0" ? "book-slot__time-btn--active" : ""}`}
          onClick={() => setSelectedSlot("r3-0")}
        >
          7:00am
        </button>
        <button
          className={`book-slot__time-btn ${selectedSlot === "r3-1" ? "book-slot__time-btn--active" : ""}`}
          onClick={() => setSelectedSlot("r3-1")}
        >
          7:30am
        </button>
        <button
          className={`book-slot__time-btn ${selectedSlot === "r3-2" ? "book-slot__time-btn--active" : ""}`}
          onClick={() => setSelectedSlot("r3-2")}
        >
          8:00am
        </button>
        <button
          className={`book-slot__time-btn ${selectedSlot === "r3-3" ? "book-slot__time-btn--active" : ""}`}
          onClick={() => setSelectedSlot("r3-3")}
        >
          8:30am
        </button>

        {/* Row 4 */}
        <button
          className={`book-slot__time-btn ${selectedSlot === "r4-0" ? "book-slot__time-btn--active" : ""}`}
          onClick={() => setSelectedSlot("r4-0")}
        >
          7:00am
        </button>
        <button
          className={`book-slot__time-btn ${selectedSlot === "r4-1" ? "book-slot__time-btn--active" : ""}`}
          onClick={() => setSelectedSlot("r4-1")}
        >
          7:30am
        </button>
        <button
          className={`book-slot__time-btn ${selectedSlot === "r4-2" ? "book-slot__time-btn--active" : ""}`}
          onClick={() => setSelectedSlot("r4-2")}
        >
          8:00am
        </button>
        <button
          className={`book-slot__time-btn ${selectedSlot === "r4-3" ? "book-slot__time-btn--active" : ""}`}
          onClick={() => setSelectedSlot("r4-3")}
        >
          8:30am
        </button>
      </div>

      {/* Proceed Button */}
      <div className="book-slot__proceed-wrap">
        <button className="book-slot__proceed-btn" onClick={handleProceed}>
          Proceed
        </button>
      </div>
    </div>
  );
};

export default BookSlot;
