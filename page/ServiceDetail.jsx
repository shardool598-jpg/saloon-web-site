import React, { useState } from "react";
import "./ServiceDetail.css";
import { useLocation, useNavigate } from "react-router-dom";

const experts = [
  { id: 1, name: "Vikram Bhutt", exp: "4- 6 yrs exp", rating: "4.8", views: "120 views", img: "/Rectangle 78.png" },
  { id: 2, name: "Pooja Bhut",   exp: "4- 6 yrs exp", rating: "4.8", views: "120 views", img: "/Rectangle 76.png" },
  { id: 3, name: "Saloni Wagh",  exp: "4- 6 yrs exp", rating: "4.8", views: "120 views", img: "/Rectangle 82.png" },
  { id: 4, name: "Simran Kour",  exp: "4- 6 yrs exp", rating: "4.8", views: "120 views", img: "/Rectangle 80.png" },
];

const ServiceDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { service, expert } = location.state || {};
  const [selected2, setSelected2] = useState(0);
  const [isBooked, setIsBooked] = useState(false);

  const handleBack = () => {
    navigate(-1);
  };

  const handleBook = () => {
    setIsBooked(!isBooked);
  };

  const handleSlotSelect = () => {
    const selectedExpert = experts.find((exp) => exp.id === selected2);

    navigate("/book-slot", {
      state: {
        service,
        expert: selectedExpert,
      },
    });
  };

  return (
    <div className="service-detail">
      {/* Hero image */}
      <div className="service-hero">
        <img
          src="/b597404657717abbab27e823764f0c7ffbd377b7.jpg"
          alt={service?.name || "Service"}
          className="service-hero__image"
        />
        <button className="service-hero__back" onClick={handleBack} aria-label="Go back">
          <svg
            width="20"
            height="20"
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
      </div>

      {/* Details card */}
      <div className="service-card">
        <div className="service-card__header">
          <h1 className="service-card__title">Sleek Haircut</h1>
          <span className="service-card__price">Rs 299</span>
        </div>

        <p className="service-card__description">
          Expertly crafted cuts tailored to your face shape and personal
          style. From precision trims to bold transformations, we provide
          professional styling that leaves your hair looking healthy and
          refreshed.
        </p>

        <div className="service-card__footer">
          <span className="service-card__duration">{service?.duration || "30 min"} service</span>
          <button
            className={`service-card__book ${isBooked ? "service-card__book--active" : ""}`}
            onClick={handleBook}
          >
            {isBooked ? "booked" : "book"}
          </button>
        </div>
      </div>

      <div className="service-detail__divider"/>

      {/* Choose Expert Section */}
      {isBooked && (
        <div className="ex-screen">
          <h2 className="ex-title">choose expert</h2>
          
          <div className="ex-grid-container">
            <div className="ex-grid">
              {experts.map((expert) => {
                const isActive = selected2 === expert.id;
                return (
                  <div
                    key={expert.id}
                    className={`ex-card ${isActive ? "ex-card--active" : ""}`}
                    onClick={() => setSelected2(expert.id)}
                  >
                    <div className="ex-card__img-wrap">
                      <img src={expert.img} alt={expert.name} className="ex-card__img" />
                    </div>
                    <div className="ex-card__body">
                      <div className="ex-card__info">
                        <p className="ex-card__name">{expert.name}</p>
                        <p className="ex-card__exp">{expert.exp}</p>
                        <div className="ex-card__meta">
                          <span className="ex-card__rating1">
                            <span className="ex-card__star">★</span>
                            {expert.rating}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Floating layout bar that overlaps dynamically across the screen view */}
            {selected2 !== 0 && (
              <button className="ex-screen__slot-btn" onClick={handleSlotSelect}>
                select slot
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceDetail;