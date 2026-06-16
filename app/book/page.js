why"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Book() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: ""
  });
  
  // New Array State for Multiple Services
  const [selectedServices, setSelectedServices] = useState([]);

  const services = [
    "Full Body Massage",
    "Facial Treatment",
    "Body Wash",
    "Pedicure & Manicure",
    "Body Detoxification",
    "Makeup & Gele"
  ];

  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", 
    "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleService = (service) => {
    setSelectedServices(prev => 
      prev.includes(service) 
        ? prev.filter(s => s !== service) 
        : [...prev, service]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation: Must select at least one service
    if (selectedServices.length === 0) {
      alert("Please select at least one service to book.");
      return;
    }

    // Check if the selected date is a Sunday (0 is Sunday in JS Date)
    const selectedDate = new Date(formData.date);
    if (selectedDate.getDay() === 0) {
      alert("We are closed on Sundays. Please select a day between Monday and Saturday.");
      return;
    }

    // Business WhatsApp number
    const whatsappNumber = "2348057058783"; 
    
    // Join the array of selected services into a readable string
    const servicesString = selectedServices.join(", ");

    const message = `*NEW BOOKING REQUEST* ✦\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Services:* ${servicesString}\n*Date:* ${formData.date}\n*Time:* ${formData.time}\n\n_Hi, I would like to confirm this booking and make my payment._`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
  };

  // Get today's date to disable past dates
  const today = new Date().toISOString().split('T')[0];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap');

        :root {
          --teal: #1A5C58;
          --teal-dark: #133f3c;
          --teal-light: #2a7a74;
          --gold: #C8864A;
          --gold-light: #d9a06e;
          --cream: #FAF4EE;
          --cream-dark: #f0e8de;
          --charcoal: #1a1a1a;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        body { font-family: 'Jost', sans-serif; background: var(--cream); color: var(--charcoal); }

        /* ── NAV ── */
        .nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; display: flex; align-items: center; justify-content: space-between; padding: 0 3rem; height: 72px; background: var(--cream); transition: box-shadow 0.3s ease, background 0.3s ease; }
        .nav.scrolled { box-shadow: 0 1px 24px rgba(26,92,88,0.08); }
        .nav-logo { display: flex; flex-direction: column; line-height: 1; text-decoration: none; }
        .nav-logo-main { font-family: 'Cormorant Garamond', serif; font-size: 1.35rem; font-weight: 600; letter-spacing: 0.12em; color: var(--teal); text-transform: uppercase; }
        .nav-logo-sub { font-family: 'Jost', sans-serif; font-size: 0.6rem; font-weight: 300; letter-spacing: 0.3em; color: var(--gold); text-transform: uppercase; margin-top: 2px; }
        .nav-links { display: flex; align-items: center; gap: 2.5rem; list-style: none; }
        .nav-links a { font-family: 'Jost', sans-serif; font-size: 0.78rem; font-weight: 400; letter-spacing: 0.18em; text-transform: uppercase; color: var(--teal); text-decoration: none; position: relative; transition: color 0.2s; }
        .nav-links a::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 1px; background: var(--gold); transition: width 0.3s ease; }
        .nav-links a:hover::after { width: 100%; }
        .nav-links a:hover { color: var(--gold); }
        .nav-cta { font-family: 'Jost', sans-serif; font-size: 0.72rem; font-weight: 500; letter-spacing: 0.2em; text-transform: uppercase; color: var(--cream) !important; background: var(--teal); padding: 0.7rem 1.5rem; border-radius: 2px; text-decoration: none; transition: background 0.25s ease !important; }
        .nav-cta::after { display: none !important; }
        .nav-cta:hover { background: var(--teal-dark) !important; color: var(--cream) !important; }
        
        .hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; background: none; border: none; padding: 4px; z-index: 200; }
        .hamburger span { display: block; width: 24px; height: 1.5px; background: var(--teal); transition: all 0.3s ease; transform-origin: center; }
        .hamburger.open span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
        .hamburger.open span:nth-child(2) { opacity: 0; }
        .hamburger.open span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

        .mobile-menu { position: fixed; inset: 0; z-index: 90; background: var(--teal); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2.5rem; opacity: 0; pointer-events: none; transition: opacity 0.35s ease; }
        .mobile-menu.open { opacity: 1; pointer-events: all; }
        .mobile-menu a { font-family: 'Cormorant Garamond', serif; font-size: 2.2rem; font-weight: 300; letter-spacing: 0.06em; color: var(--cream); text-decoration: none; transition: color 0.2s; }
        .mobile-menu a:hover { color: var(--gold-light); }
        .mobile-menu-divider { width: 40px; height: 1px; background: rgba(250,244,238,0.2); }
        .mobile-menu-cta { font-family: 'Jost', sans-serif !important; font-size: 0.75rem !important; font-weight: 500 !important; letter-spacing: 0.25em !important; text-transform: uppercase; background: var(--gold); color: var(--cream) !important; padding: 0.9rem 2.5rem !important; border-radius: 2px; margin-top: 0.5rem; }

        /* ── BOOKING PAGE ── */
        .book-section { min-height: 100vh; padding: 120px 3rem 6rem; display: flex; justify-content: center; align-items: flex-start; background: var(--cream); }
        .book-container { width: 100%; max-width: 900px; background: #ffffff; padding: 4rem 5rem; box-shadow: 0 20px 40px rgba(26,92,88,0.04); border-top: 4px solid var(--teal); display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; }
        
        .book-header { display: flex; flex-direction: column; justify-content: center; }
        .book-eyebrow { font-family: 'Jost', sans-serif; font-size: 0.7rem; font-weight: 500; letter-spacing: 0.3em; text-transform: uppercase; color: var(--gold); margin-bottom: 1rem; }
        .book-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(2.5rem, 4vw, 3.5rem); font-weight: 300; color: var(--teal); line-height: 1.1; margin-bottom: 1.5rem; }
        .book-title em { font-style: italic; color: var(--gold); }
        .book-desc { font-family: 'Jost', sans-serif; font-size: 0.95rem; font-weight: 300; line-height: 1.8; color: #666; margin-bottom: 2rem; }
        
        .book-rules { background: var(--cream-dark); padding: 1.5rem; border-left: 2px solid var(--gold); }
        .rule-item { display: flex; align-items: center; gap: 0.5rem; font-family: 'Jost', sans-serif; font-size: 0.8rem; color: var(--charcoal); margin-bottom: 0.5rem; }
        .rule-item:last-child { margin-bottom: 0; }
        .rule-icon { color: var(--gold); font-size: 0.6rem; }

        .book-form { display: flex; flex-direction: column; gap: 1.5rem; }
        .form-group { display: flex; flex-direction: column; gap: 0.5rem; }
        .form-label { font-family: 'Jost', sans-serif; font-size: 0.75rem; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; color: var(--teal); }
        
        .form-input, .form-select { width: 100%; padding: 1rem 1.2rem; font-family: 'Jost', sans-serif; font-size: 0.9rem; color: var(--charcoal); background: var(--cream); border: 1px solid transparent; outline: none; transition: all 0.3s ease; border-radius: 2px; }
        .form-input:focus, .form-select:focus { border-color: var(--gold); background: #ffffff; box-shadow: 0 0 0 4px rgba(200, 134, 74, 0.1); }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

        /* ── MULTI-SELECT PILLS ── */
        .services-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.8rem; }
        .service-pill {
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 0.8rem 0.5rem;
          font-family: 'Jost', sans-serif;
          font-size: 0.8rem;
          background: var(--cream);
          border: 1px solid #e5e5e5;
          color: var(--charcoal);
          cursor: pointer;
          border-radius: 2px;
          transition: all 0.2s ease;
          user-select: none;
        }
        .service-pill.active {
          background: var(--teal);
          color: #ffffff;
          border-color: var(--teal);
        }
        .service-pill:hover:not(.active) {
          border-color: var(--teal);
        }

        .submit-btn { margin-top: 1rem; width: 100%; padding: 1.2rem; font-family: 'Jost', sans-serif; font-size: 0.8rem; font-weight: 500; letter-spacing: 0.2em; text-transform: uppercase; color: #ffffff; background: var(--teal); border: none; cursor: pointer; transition: background 0.3s ease; border-radius: 2px; }
        .submit-btn:hover { background: var(--teal-dark); }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .nav { padding: 0 1.5rem; }
          .nav-links { display: none; }
          .hamburger { display: flex; }
          .book-container { grid-template-columns: 1fr; gap: 3rem; padding: 3rem 2.5rem; }
        }

        @media (max-width: 480px) {
          .book-section { padding: 100px 1.5rem 4rem; }
          .book-container { padding: 2.5rem 1.5rem; }
          .form-row, .services-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* NAV */}
      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <Link href="/" className="nav-logo">
          <span className="nav-logo-main">Perfect Touch</span>
          <span className="nav-logo-sub">Spa & Wellness · Oyo State</span>
        </Link>
        <ul className="nav-links">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/#services">Services</Link></li>
          <li><Link href="/shop">Shop</Link></li>
          <li><Link href="/book" className="nav-cta">Book Now</Link></li>
        </ul>
        <button className={`hamburger${menuOpen ? " open" : ""}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <div className="mobile-menu-divider" />
        <Link href="/#services" onClick={() => setMenuOpen(false)}>Services</Link>
        <div className="mobile-menu-divider" />
        <Link href="/shop" onClick={() => setMenuOpen(false)}>Shop</Link>
        <div className="mobile-menu-divider" />
        <Link href="/book" className="mobile-menu-cta" onClick={() => setMenuOpen(false)}>Book a Session</Link>
      </div>

      {/* BOOKING SECTION */}
      <main className="book-section">
        <div className="book-container">
          
          <div className="book-header">
            <p className="book-eyebrow">Reserve Your Stillness</p>
            <h1 className="book-title">Book your <em>session</em> with us.</h1>
            <p className="book-desc">
              Select your preferred services, date, and time. Upon submission, you will be securely redirected to our WhatsApp desk to confirm your slot and receive payment details instantly.
            </p>
            
            <div className="book-rules">
              <div className="rule-item"><span className="rule-icon">✦</span><span>Operating Hours: Mon - Sat (9:00 AM - 6:00 PM)</span></div>
              <div className="rule-item"><span className="rule-icon">✦</span><span>Sundays: Closed for Rest</span></div>
              <div className="rule-item"><span className="rule-icon">✦</span><span>Payment secures your booking slot.</span></div>
            </div>
          </div>

          <form className="book-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" name="name" className="form-input" placeholder="Jane Doe" required value={formData.name} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label className="form-label">WhatsApp Number</label>
              <input type="tel" name="phone" className="form-input" placeholder="+234..." required value={formData.phone} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label className="form-label">Select Services (Choose Multiple)</label>
              <div className="services-grid">
                {services.map(service => (
                  <label key={service} className={`service-pill ${selectedServices.includes(service) ? 'active' : ''}`}>
                    <input 
                      type="checkbox" 
                      hidden 
                      checked={selectedServices.includes(service)}
                      onChange={() => toggleService(service)}
                    />
                    {service}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Date</label>
                <input type="date" name="date" className="form-input" required min={today} value={formData.date} onChange={handleChange} />
              </div>

              <div className="form-group">
                <label className="form-label">Time</label>
                <select name="time" className="form-select" required value={formData.time} onChange={handleChange}>
                  <option value="" disabled>Select time...</option>
                  {timeSlots.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            </div>

            <button type="submit" className="submit-btn">
              Continue to WhatsApp →
            </button>
          </form>

        </div>
      </main>
    </>
  );
}




