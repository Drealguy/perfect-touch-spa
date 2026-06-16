"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Developer Ad State
  const [showAd, setShowAd] = useState(false);
  const [adDismissed, setAdDismissed] = useState(false);

  const WHATSAPP_NUMBER = "2348057058783"; // Spa's Number
  const DEV_WHATSAPP = "2349167802170"; // Your Developer Number

  const devMessage = encodeURIComponent("Hi Feranmi, I want this kind of website for my business");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setScrolled(scrollPosition > 20);
      
      // Show ad after scrolling 800px, but only if they haven't dismissed it
      if (scrollPosition > 800 && !adDismissed) {
        setShowAd(true);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [adDismissed]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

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

        body {
          font-family: 'Jost', sans-serif;
          background: var(--cream);
          color: var(--charcoal);
        }

        /* ── NAV ── */
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 3rem; height: 72px; background: var(--cream);
          transition: box-shadow 0.3s ease, background 0.3s ease;
        }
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

        /* ── HAMBURGER ── */
        .hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; background: none; border: none; padding: 4px; z-index: 200; }
        .hamburger span { display: block; width: 24px; height: 1.5px; background: var(--teal); transition: all 0.3s ease; transform-origin: center; }
        .hamburger.open span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
        .hamburger.open span:nth-child(2) { opacity: 0; }
        .hamburger.open span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

        /* ── MOBILE MENU ── */
        .mobile-menu { position: fixed; inset: 0; z-index: 90; background: var(--teal); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2.5rem; opacity: 0; pointer-events: none; transition: opacity 0.35s ease; }
        .mobile-menu.open { opacity: 1; pointer-events: all; }
        .mobile-menu a { font-family: 'Cormorant Garamond', serif; font-size: 2.2rem; font-weight: 300; letter-spacing: 0.06em; color: var(--cream); text-decoration: none; transition: color 0.2s; }
        .mobile-menu a:hover { color: var(--gold-light); }
        .mobile-menu-divider { width: 40px; height: 1px; background: rgba(250,244,238,0.2); }
        .mobile-menu-cta { font-family: 'Jost', sans-serif !important; font-size: 0.75rem !important; font-weight: 500 !important; letter-spacing: 0.25em !important; text-transform: uppercase; background: var(--gold); color: var(--cream) !important; padding: 0.9rem 2.5rem !important; border-radius: 2px; margin-top: 0.5rem; }

        /* ── HERO ── */
        .hero { min-height: 100vh; display: grid; grid-template-columns: 1fr 1fr; padding-top: 72px; }
        .hero-left { background: var(--teal); display: flex; flex-direction: column; justify-content: center; padding: 5rem 4rem 5rem 5rem; position: relative; overflow: hidden; }
        .hero-left::before { content: ''; position: absolute; top: -60px; right: -60px; width: 220px; height: 220px; border-radius: 50%; border: 1px solid rgba(200, 134, 74, 0.15); }
        .hero-left::after { content: ''; position: absolute; bottom: 40px; left: -30px; width: 120px; height: 120px; border-radius: 50%; border: 1px solid rgba(250, 244, 238, 0.08); }
        .hero-eyebrow { font-family: 'Jost', sans-serif; font-size: 0.65rem; font-weight: 400; letter-spacing: 0.35em; text-transform: uppercase; color: var(--gold-light); margin-bottom: 1.8rem; display: flex; align-items: center; gap: 1rem; }
        .hero-eyebrow::before { content: ''; display: block; width: 32px; height: 1px; background: var(--gold); }
        .hero-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(3rem, 5vw, 4.8rem); font-weight: 300; line-height: 1.08; color: var(--cream); margin-bottom: 2rem; }
        .hero-title em { font-style: italic; color: var(--gold-light); }
        .hero-body { font-family: 'Jost', sans-serif; font-size: 0.9rem; font-weight: 300; line-height: 1.9; color: rgba(250, 244, 238, 0.72); max-width: 360px; margin-bottom: 3rem; }
        .hero-actions { display: flex; align-items: center; gap: 1.5rem; }
        .btn-primary { font-family: 'Jost', sans-serif; font-size: 0.72rem; font-weight: 500; letter-spacing: 0.22em; text-transform: uppercase; color: var(--teal); background: var(--gold); padding: 1rem 2rem; border-radius: 2px; text-decoration: none; transition: background 0.25s ease, color 0.25s ease; white-space: nowrap; }
        .btn-primary:hover { background: var(--gold-light); }
        .btn-ghost { font-family: 'Jost', sans-serif; font-size: 0.72rem; font-weight: 400; letter-spacing: 0.22em; text-transform: uppercase; color: rgba(250, 244, 238, 0.65); text-decoration: none; display: flex; align-items: center; gap: 0.5rem; transition: color 0.2s; white-space: nowrap; }
        .btn-ghost::after { content: '→'; transition: transform 0.2s; }
        .btn-ghost:hover { color: var(--cream); }
        .btn-ghost:hover::after { transform: translateX(4px); }

        /* ── HERO RIGHT ── */
        .hero-right { background: var(--cream); display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 5rem 4rem; position: relative; gap: 2rem; }
        .hero-tagline-block { text-align: center; max-width: 320px; }
        .tagline-ornament { font-family: 'Cormorant Garamond', serif; font-size: 4rem; font-weight: 300; color: var(--gold); line-height: 1; margin-bottom: 0.5rem; opacity: 0.3; }
        .tagline-text { font-family: 'Cormorant Garamond', serif; font-size: clamp(1.4rem, 2.2vw, 1.8rem); font-weight: 300; font-style: italic; color: var(--teal); line-height: 1.5; margin-bottom: 1.5rem; }
        .tagline-detail { font-family: 'Jost', sans-serif; font-size: 0.72rem; font-weight: 300; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); }
        .hero-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: var(--cream-dark); border: 1px solid var(--cream-dark); width: 100%; max-width: 300px; border-radius: 2px; overflow: hidden; }
        .hero-stat { background: var(--cream); padding: 1.5rem 1rem; text-align: center; }
        .stat-num { font-family: 'Cormorant Garamond', serif; font-size: 2.2rem; font-weight: 400; color: var(--teal); line-height: 1; margin-bottom: 0.3rem; }
        .stat-label { font-family: 'Jost', sans-serif; font-size: 0.6rem; font-weight: 400; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); }
        .hero-location { display: flex; align-items: center; gap: 0.4rem; font-family: 'Jost', sans-serif; font-size: 0.65rem; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(26, 92, 88, 0.45); }
        .hero-location::before { content: '◆'; font-size: 0.4rem; color: var(--gold); }

        /* ── SERVICES SECTION ── */
        .services { padding: 8rem 4rem; background: var(--cream-dark); text-align: center; }
        .services-header { margin-bottom: 4rem; display: flex; flex-direction: column; align-items: center; }
        .services-eyebrow { font-family: 'Jost', sans-serif; font-size: 0.7rem; font-weight: 500; letter-spacing: 0.3em; text-transform: uppercase; color: var(--teal); margin-bottom: 1rem; }
        .services-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(2.5rem, 4vw, 3.5rem); font-weight: 300; color: var(--charcoal); }
        .services-title em { font-style: italic; color: var(--gold); }
        .services-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2rem; max-width: 1200px; margin: 0 auto; }
        .service-card { background: var(--cream); padding: 3rem 2.5rem; border-top: 3px solid var(--teal); text-align: left; transition: transform 0.3s ease, box-shadow 0.3s ease; display: flex; flex-direction: column; }
        .service-card:hover { transform: translateY(-5px); box-shadow: 0 15px 40px rgba(26, 92, 88, 0.06); }
        .service-icon { font-family: 'Cormorant Garamond', serif; font-size: 2rem; color: var(--gold); margin-bottom: 1.5rem; line-height: 1; }
        .service-title { font-family: 'Cormorant Garamond', serif; font-size: 1.8rem; font-weight: 400; color: var(--teal); margin-bottom: 1rem; }
        .service-desc { font-family: 'Jost', sans-serif; font-size: 0.9rem; font-weight: 300; line-height: 1.7; color: #555; margin-bottom: 2.5rem; flex-grow: 1; }
        .service-link { font-family: 'Jost', sans-serif; font-size: 0.75rem; font-weight: 500; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); text-decoration: none; display: inline-flex; align-items: center; gap: 0.5rem; transition: color 0.2s; align-self: flex-start; }
        .service-link::after { content: '→'; transition: transform 0.2s; }
        .service-link:hover { color: var(--teal); }
        .service-link:hover::after { transform: translateX(4px); }

        /* ── CONTACT SECTION ── */
        .contact-section { padding: 6rem 4rem; background: var(--teal); color: var(--cream); text-align: center; }
        .contact-container { max-width: 600px; margin: 0 auto; }
        .contact-eyebrow { font-family: 'Jost', sans-serif; font-size: 0.7rem; font-weight: 500; letter-spacing: 0.3em; text-transform: uppercase; color: var(--gold); margin-bottom: 1rem; }
        .contact-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(2.5rem, 4vw, 3.5rem); font-weight: 300; margin-bottom: 1.5rem; color: var(--cream); line-height: 1.1; }
        .contact-title em { color: var(--gold); font-style: italic; }
        .contact-info { font-family: 'Jost', sans-serif; font-size: 0.9rem; font-weight: 300; color: rgba(250, 244, 238, 0.8); margin-bottom: 2.5rem; line-height: 1.8; }
        .contact-btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.6rem; background: #25D366; color: #fff; padding: 1.2rem 2.5rem; border-radius: 2px; font-family: 'Jost', sans-serif; font-size: 0.8rem; font-weight: 500; letter-spacing: 0.15em; text-transform: uppercase; text-decoration: none; transition: background 0.3s; }
        .contact-btn:hover { background: #1ebe5a; }

        /* ── FOOTER ── */
        .footer { background: var(--charcoal); color: var(--cream); padding: 5rem 4rem 2rem; text-align: center; }
        .footer-logo { font-family: 'Cormorant Garamond', serif; font-size: 1.8rem; font-weight: 400; letter-spacing: 0.1em; color: var(--gold); margin-bottom: 0.5rem; }
        .footer-sub { font-family: 'Jost', sans-serif; font-size: 0.65rem; font-weight: 300; letter-spacing: 0.25em; text-transform: uppercase; color: rgba(250, 244, 238, 0.5); margin-bottom: 3rem; }
        .footer-links { display: flex; justify-content: center; gap: 2.5rem; margin-bottom: 4rem; flex-wrap: wrap; list-style: none; }
        .footer-links a { font-family: 'Jost', sans-serif; font-size: 0.75rem; font-weight: 400; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(250, 244, 238, 0.7); text-decoration: none; transition: color 0.2s; }
        .footer-links a:hover { color: var(--gold); }
        .footer-bottom { font-family: 'Jost', sans-serif; font-size: 0.65rem; color: rgba(250, 244, 238, 0.3); letter-spacing: 0.1em; border-top: 1px solid rgba(250, 244, 238, 0.08); padding-top: 2rem; display: flex; flex-direction: column; gap: 0.5rem; }

        /* ── DEVELOPER MINI AD ── */
        .mini-ad {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          background: #ffffff;
          border-left: 3px solid var(--gold);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          padding: 1.25rem 1.5rem;
          width: 320px;
          border-radius: 4px;
          z-index: 1000;
          transform: translateX(120%);
          opacity: 0;
          transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.4s ease;
        }
        
        .mini-ad.visible {
          transform: translateX(0);
          opacity: 1;
        }
        
        .mini-ad-close {
          position: absolute;
          top: 0.5rem;
          right: 0.5rem;
          background: none;
          border: none;
          font-size: 1rem;
          color: #999;
          cursor: pointer;
          padding: 4px;
          line-height: 1;
          transition: color 0.2s;
        }
        .mini-ad-close:hover { color: var(--charcoal); }
        
        .mini-ad-text {
          font-family: 'Jost', sans-serif;
          font-size: 0.85rem;
          font-weight: 400;
          color: var(--charcoal);
          margin-bottom: 1rem;
          line-height: 1.5;
          padding-right: 1rem; /* leave space for close button */
        }
        
        .mini-ad-btn {
          display: inline-block;
          background: var(--teal);
          color: var(--cream);
          font-family: 'Jost', sans-serif;
          font-size: 0.7rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          padding: 0.6rem 1rem;
          border-radius: 2px;
          transition: background 0.2s;
        }
        .mini-ad-btn:hover { background: var(--teal-dark); }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .hero { grid-template-columns: 1fr; }
          .hero-left { padding: 4rem 2.5rem; min-height: 70vh; }
          .hero-right { padding: 4rem 2.5rem; }
          .nav { padding: 0 1.5rem; }
          .nav-links { display: none; }
          .hamburger { display: flex; }
          .services { padding: 5rem 2rem; }
          .contact-section { padding: 5rem 2rem; }
          .footer { padding: 4rem 2rem 2rem; }
          
          .mini-ad {
            bottom: 1.5rem;
            right: 1.5rem;
            left: 1.5rem;
            width: auto;
          }
        }

        @media (max-width: 480px) {
          .hero-left { padding: 3rem 1.5rem 3.5rem; }
          .hero-right { padding: 3rem 1.5rem; }
          .hero-actions { flex-direction: column; align-items: flex-start; gap: 1.2rem; }
          .hero-stats { max-width: 100%; }
          .services { padding: 4rem 1.5rem; }
          .services-grid { grid-template-columns: 1fr; }
          .contact-section { padding: 4rem 1.5rem; }
          .footer-links { gap: 1.5rem; flex-direction: column; }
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
          <li><Link href="#services">Services</Link></li>
          <li><Link href="/shop">Shop</Link></li>
          <li><Link href="/book" className="nav-cta">Book Now</Link></li>
        </ul>

        <button
          className={`hamburger${menuOpen ? " open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <div className="mobile-menu-divider" />
        <Link href="#services" onClick={() => setMenuOpen(false)}>Services</Link>
        <div className="mobile-menu-divider" />
        <Link href="/shop" onClick={() => setMenuOpen(false)}>Shop</Link>
        <div className="mobile-menu-divider" />
        <Link href="/book" className="mobile-menu-cta" onClick={() => setMenuOpen(false)}>
          Book a Session
        </Link>
      </div>

      {/* HERO */}
      <main className="hero">
        <section className="hero-left">
          <p className="hero-eyebrow">Oyo State's Premium Wellness Retreat</p>
          <h1 className="hero-title">
            Where <em>stillness</em><br />
            becomes<br />
            your strength.
          </h1>
          <p className="hero-body">
            Step away from the noise. At Perfect Touch Spa, every treatment
            is carefully crafted to restore your body, quiet your
            mind, and return you to yourself.
          </p>
          <div className="hero-actions">
            <Link href="/book" className="btn-primary">Book a Session</Link>
            <Link href="/shop" className="btn-ghost">Shop Products  </Link>
          </div>
        </section>

        <section className="hero-right">
          <div className="hero-tagline-block">
            <div className="tagline-ornament">✦</div>
            <p className="tagline-text">
              "Healing is not a luxury —<br />it is a return to self."
            </p>
            <span className="tagline-detail">Be Your Glow</span>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="stat-num">12+</div>
              <div className="stat-label">Therapies</div>
            </div>
            <div className="hero-stat">
              <div className="stat-num">500+</div>
              <div className="stat-label">Clients Served</div>
            </div>
            <div className="hero-stat">
              <div className="stat-num">5★</div>
              <div className="stat-label">Rated</div>
            </div>
            <div className="hero-stat">
              <div className="stat-num">3yr</div>
              <div className="stat-label">Of Excellence</div>
            </div>
          </div>

          <p className="hero-location">, Oyo State, Nigeria</p>
        </section>
      </main>

      {/* SERVICES */}
      <section className="services" id="services">
        <div className="services-header">
          <p className="services-eyebrow">Our Offerings</p>
          <h2 className="services-title">Signature <em>Treatments</em></h2>
        </div>
        
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">✧</div>
            <h3 className="service-title">Full Body Massage</h3>
            <p className="service-desc">Release deep-seated tension and improve circulation with our comprehensive, therapeutic full-body manipulation.</p>
            <Link href="/book" className="service-link">Book Now</Link>
          </div>

          <div className="service-card">
            <div className="service-icon">✧</div>
            <h3 className="service-title">Facial Treatment</h3>
            <p className="service-desc">Rejuvenate your skin with our deep-cleansing, exfoliating, and nourishing facial therapies designed for a radiant glow.</p>
            <Link href="/book" className="service-link">Book Now</Link>
          </div>

          <div className="service-card">
            <div className="service-icon">✧</div>
            <h3 className="service-title">Body Wash</h3>
            <p className="service-desc">A revitalizing deep cleanse and exfoliation that removes impurities, leaving your skin soft, supple, and refreshed.</p>
            <Link href="/book" className="service-link">Book Now</Link>
          </div>

          <div className="service-card">
            <div className="service-icon">✧</div>
            <h3 className="service-title">Pedicure & Manicure</h3>
            <p className="service-desc">Complete care for your hands and feet, featuring exfoliation, cuticle care, targeted massage, and professional polish application.</p>
            <Link href="/book" className="service-link">Book Now</Link>
          </div>

          <div className="service-card">
            <div className="service-icon">✧</div>
            <h3 className="service-title">Body Detoxification</h3>
            <p className="service-desc">Flush out toxins and reset your physical system with our specialized detox wraps and holistic lymphatic drainage techniques.</p>
            <Link href="/book" className="service-link">Book Now</Link>
          </div>

          <div className="service-card">
            <div className="service-icon">✧</div>
            <h3 className="service-title">Makeup & Gele</h3>
            <p className="service-desc">Flawless, professional makeup artistry and traditional Gele tying tailored to perfection for your special events and occasions.</p>
            <Link href="/book" className="service-link">Book Now</Link>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section">
        <div className="contact-container">
          <p className="contact-eyebrow">Get in Touch</p>
          <h2 className="contact-title">Ready to restore your <em>balance?</em></h2>
          <p className="contact-info">
            Operating Hours: Monday – Saturday (9:00 AM - 6:00 PM)<br />
            Oyo State, Nigeria
          </p>
          <a 
            href={`https://wa.me/${WHATSAPP_NUMBER}`} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="contact-btn"
          >
            Chat with us on WhatsApp
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-logo">PERFECT TOUCH</div>
        <div className="footer-sub">Spa & Wellness</div>
        
        <ul className="footer-links">
          <li><Link href="/">Home</Link></li>
          <li><Link href="#services">Services</Link></li>
          <li><Link href="/shop">Shop Products</Link></li>
          <li><Link href="/book">Book a Session</Link></li>
        </ul>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Perfect Touch Spa. All Rights Reserved.</p>
          <p>
            Designed by{" "}
            <a 
              href="https://feranmiojediji.com" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ color: "var(--gold)", textDecoration: "none", transition: "color 0.2s" }}
            >
              feranmiojediji.com
            </a>
          </p>
        </div>
      </footer>

      {/* DEVELOPER MINI AD TOAST */}
      <div className={`mini-ad ${showAd ? "visible" : ""}`}>
        <button 
          onClick={() => {
            setShowAd(false);
            setAdDismissed(true);
          }} 
          className="mini-ad-close"
          aria-label="Close ad"
        >
          ✕
        </button>
        <p className="mini-ad-text">
          Do you need a premium mini website like this for your business?
        </p>
        <a 
          href={`https://wa.me/${DEV_WHATSAPP}?text=${devMessage}`} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="mini-ad-btn"
        >
          Contact Feranmi
        </a>
      </div>
    </>
  );
}