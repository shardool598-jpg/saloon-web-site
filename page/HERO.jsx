import { Search, CalendarDays } from "lucide-react";
import "./HERO.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { clearAuthSession } from "./auth";
import Cookies from "js-cookie";

const slides = [
  { id: 1, url: "/unsplash_LGXN4OSQSa4.png", alt: "Salon interior 1" },
  { id: 2, url: "/unsplash_LGXN4OSQSa4.png", alt: "Salon interior 2" },
  { id: 3, url: "/unsplash_LGXN4OSQSa4.png", alt: "Salon interior 3" },
];

const experts = [
  { id: 1, name: "Vikram Bhutt", exp: "4- 6 yrs exp", rating: "4.8", views: "120 views", img: "/Rectangle 78.png" },
  { id: 2, name: "Pooja Bhut",   exp: "4- 6 yrs exp", rating: "4.8", views: "120 views", img: "/Rectangle 76.png" },
  { id: 3, name: "Saloni Wagh",  exp: "4- 6 yrs exp", rating: "4.8", views: "120 views", img: "/Rectangle 82.png" },
  { id: 4, name: "Simran Kour",  exp: "4- 6 yrs exp", rating: "4.8", views: "120 views", img: "/Rectangle 80.png" },
];

const services = [
  { id: 1, name: "hair cut", duration: "30 min",  img: "/Ellipse 18.png" },
  { id: 2, name: "Mackup",   duration: "55 min",  img: "/Ellipse 20.png" },
  { id: 3, name: "Pedicure", duration: "25 min",  img: "/Ellipse 22.png" },
  { id: 4, name: "Waxing",   duration: "45min",   img: "/Ellipse 19.png" },
  { id: 5, name: "Facial",   duration: "85 min",  img: "/Ellipse 21.png" },
  { id: 6, name: "Spa",      duration: "120 min", img: "/Ellipse 23.png" },
];

const NAV_ITEMS = [
  {
    id: "home",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
      </svg>
    ),
  },
  {
    id: "search",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    id: "calendar",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    id: "profile",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
];

export default function Hero() {
  const navigate = useNavigate();

  const [selected, setSelected] = useState(0);
  const [selected2, setSelected2] = useState(0);
  const [activeNav, setActiveNav] = useState("home");
  const [activeIndex, setActiveIndex] = useState(1);

  // ── Refresh-safe: re-hydrate sessionStorage from cookie ─────────────────
  // sessionStorage dies on refresh, but cookie survives.
  // So we always sync from cookie on every mount (including after refresh).
// ── Auth check + Back button → logout (refresh-safe) ───────────────────
// Login.jsx
useEffect(() => {
  const cookieLoggedIn = Cookies.get("isLoggedIn");

  if (cookieLoggedIn !== "true") {
    navigate("/login", { replace: true });
    return;
  }

  sessionStorage.setItem("isLoggedIn", "true");

  const alreadyArmed = sessionStorage.getItem("heroBackArmed") === "true";

  if (!alreadyArmed) {
    window.history.pushState({ onHero: true }, "");
    sessionStorage.setItem("heroBackArmed", "true");
  }

  const handlePopState = () => {
    clearAuthSession();
    sessionStorage.removeItem("heroBackArmed");
    navigate("/login", { replace: true });
  };

  window.addEventListener("popstate", handlePopState);
  return () => window.removeEventListener("popstate", handlePopState);
}, [navigate]);

  // ── Back button → logout ─────────────────────────────────────────────────
  // Strategy: on mount, replace the current history entry with a marked one,
  // then push a second "buffer" entry on top.
  // When back is pressed, the buffer pops and popstate fires.
  // We check: did we land on our marked entry? If yes → real back → logout.
  // We do NOT use pushState sentinel (breaks on refresh). Instead we use
  // replaceState to tag the current entry, then track via popstate delta.
 

  // ── Logout button ────────────────────────────────────────────────────────
  const handleLogout = () => {
    clearAuthSession();
    navigate("/login", { replace: true });
  };

  // ── Auto-navigate to ServiceDetail the moment both a service AND an ─────
  // expert are selected. No button click needed.
  useEffect(() => {
    if (selected !== 0 && selected2 !== 0) {
      const selectedService = services.find((s) => s.id === selected);
      const selectedExpert = experts.find((e) => e.id === selected2);

      navigate("/service-detail", {
        state: {
          service: selectedService,
          expert: selectedExpert,
        },
      });
    }
  }, [selected, selected2, navigate]);

  // ── Carousel ─────────────────────────────────────────────────────────────
  const prev = () => setActiveIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setActiveIndex((i) => (i + 1) % slides.length);

  const getSlideClass = (i) => {
    if (i === activeIndex) return "slide slide--center";
    const prevIndex = (activeIndex - 1 + slides.length) % slides.length;
    const nextIndex = (activeIndex + 1) % slides.length;
    if (i === prevIndex) return "slide slide--left";
    if (i === nextIndex) return "slide slide--right";
    return "slide slide--hidden";
  };

  return (
    <div className="hero-wrapper">
      <button onClick={handleLogout}>Logout</button>

      <div className="search-wrapper">
        <div className="search-container">
          <Search size={22} className="search-icon" />
          <input type="text" placeholder="Search..." className="search-input" />
        </div>
        <button className="calendar-btn">
          <CalendarDays size={22} />
        </button>
      </div>

      <div className="hero-text">
        <p className="welcome">Welcome to</p>
        <h1 className="salon-name">
          <span className="highlight">Lumier</span> Beauty Salon
        </h1>
        <h2 className="section-titleyou">Special For You</h2>
      </div>

      <div className="pic">
        <img className="pic1" src="/Rectangle 62.png" alt="" />
        <div className="pic2-container">
          <img className="pic2" src="/catppuccin_salesforce.png" alt="" />
          <img className="pic3" src="/Ellipse 17.png" alt="" />
          <img className="pic4" src="/Vector.png" alt="" />
        </div>
        <h2 className="section-titletop">Top Services</h2>
      </div>

      <div className="screen">
        <div className="grid">
          {services.map((svc) => (
            <div
              key={svc.id}
              className={`card ${selected === svc.id ? "card--active" : ""}`}
              onClick={() => setSelected(svc.id)}
            >
              <div className="card__img-wrap">
                <img src={svc.img} alt={svc.name} className="card__img" />
              </div>
              <p className="card__name">{svc.name}</p>
              <p className="card__duration">{svc.duration}</p>
            </div>
          ))}
        </div>

        <nav className="bottom-nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-btn ${activeNav === item.id ? "nav-btn--active" : ""}`}
              onClick={() => setActiveNav(item.id)}
            >
              {item.icon}
            </button>
          ))}
        </nav>
      </div>

      <div className="ex-screen1">
        <h2 className="ex-title">experts</h2>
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
                      <span className="ex-card__rating">
                        <span className="ex-card__star">★</span>
                        {expert.rating} ({expert.views})
                      </span>
                      <button className="ex-card__btn1">
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
                          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      <div className="carousel-wrapper">
        <div className="carousel-track">
          {slides.map((slide, i) => (
            <div key={slide.id} className={getSlideClass(i)}>
              <img src={slide.url} alt={slide.alt} draggable={false} />
            </div>
          ))}
          <button className="arrow arrow--left" onClick={prev} aria-label="Previous">
            <img src="/Vector (1).png" alt="Previous" />
          </button>
          <button className="arrow arrow--right" onClick={next} aria-label="Next">
            <img src="/Vector (2).png" alt="Next" />
          </button>
        </div>

        <div className="dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`dot ${i === activeIndex ? "dot--active" : ""}`}
              onClick={() => setActiveIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <button className="get-location-btn">Get Location</button>
      </div>
    </div>
  );
}
