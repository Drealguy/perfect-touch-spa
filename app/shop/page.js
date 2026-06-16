"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// ── CONFIG ──
const WHATSAPP_NUMBER = "2348057058783"; 
const ACCOUNT_NAME = "Adewuyi Olayemi";
const ACCOUNT_NUMBER = "004035093";
const BANK_NAME = "Access Bank";

// ── REAL INVENTORY ──
const PRODUCTS = [
  {
    id: 1,
    name: "Dulu",
    category: "Wellness",
    price: 15000,
    emoji: "🌿",
    image: "/products/dulu.jpg", 
    description: "Premium wellness support for your daily routine.",
  },
  {
    id: 2,
    name: "Suri",
    category: "Wellness",
    price: 15000,
    emoji: "✨",
    image: "/products/suri.jpg",
    description: "Revitalize and refresh your system naturally.",
  },
  {
    id: 3,
    name: "6-in-1 Coffee",
    category: "Beverage",
    price: 15000,
    emoji: "☕",
    image: "/products/coffee.jpg",
    description: "A powerful blend of 6 active ingredients to start your day right.",
  },
  {
    id: 4,
    name: "Max Active",
    category: "Supplements",
    price: 10000,
    emoji: "⚡",
    image: "/products/max-active.jpg",
    description: "Daily energy and vitality booster.",
  },
  {
    id: 5,
    name: "Max Active Plus",
    category: "Supplements",
    price: 10000,
    emoji: "🔥",
    image: "/products/max-active-plus.jpg",
    description: "Enhanced formula for maximum performance and health.",
  },
  {
    id: 6,
    name: "Premium Soap",
    category: "Skincare",
    price: 3000,
    emoji: "🧼",
    image: "/products/soap.jpg",
    description: "Deep cleansing and nourishing formula for a natural glow.",
  },
  {
    id: 7,
    name: "Charcoal Whitening Toothpaste",
    category: "Dental",
    price: 4500,
    emoji: "🦷",
    image: "/products/toothpaste.jpg",
    description: "Activated charcoal for a naturally brighter, cleaner smile.",
  },
];

const fmt = (n) =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(n);

export default function ShopPage() {
  const [quantities, setQuantities] = useState({});
  const [step, setStep] = useState("idle");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", delivery: "pickup" });
  const [errors, setErrors] = useState({});
  
  // Navigation State
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getQty = (id) => quantities[id] || 1;

  const setQty = (id, val) => {
    const v = Math.max(1, Math.min(99, Number(val)));
    setQuantities((q) => ({ ...q, [id]: v }));
  };

  const openOrder = (product) => {
    setSelectedProduct(product);
    setForm({ name: "", phone: "", delivery: "pickup" });
    setErrors({});
    setStep("form");
  };

  const validateForm = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 10)
      e.phone = "Enter a valid WhatsApp number";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const total = selectedProduct ? selectedProduct.price * getQty(selectedProduct.id) : 0;

  const goToPayment = () => {
    if (validateForm()) setStep("payment");
  };

  const handlePaid = () => {
    const qty = getQty(selectedProduct.id);
    const deliveryText = form.delivery === "delivery" ? "Home Delivery" : "Store Pickup";
    const msg = encodeURIComponent(
      `Hi Perfect Touch Spa! 👋\n\nI have already made my payment for:\n\n` +
      `🛍️ *${selectedProduct.name}*\n` +
      `📦 Qty: ${qty}\n` +
      `💰 Total Paid: ${fmt(total)}\n` +
      `📋 Delivery: ${deliveryText}\n\n` +
      `Here is my receipt — please confirm my order. 🙏\n\n` +
      `— ${form.name}\n📞 ${form.phone}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
    setStep("done");
  };

  const closeModal = () => {
    setStep("idle");
    setSelectedProduct(null);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap');

        :root {
          --teal: #1A5C58;
          --teal-dark: #133f3c;
          --gold: #C8864A;
          --gold-light: #d9a06e;
          --cream: #FAF4EE;
          --cream-dark: #f0e8de;
          --charcoal: #1a1a1a;
          --muted: #7a7570;
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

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

        /* ── HEADER ── */
        .shop-header { text-align: center; padding: 8rem 2rem 2.5rem; }
        .shop-header-eyebrow { font-size: 0.65rem; letter-spacing: 0.35em; text-transform: uppercase; color: var(--gold); margin-bottom: 1rem; }
        .shop-header h1 { font-family: 'Cormorant Garamond', serif; font-size: clamp(2.2rem, 5vw, 3.5rem); font-weight: 300; color: var(--teal); margin-bottom: 0.8rem; line-height: 1.1; }
        .shop-header p { font-size: 0.88rem; font-weight: 300; color: var(--muted); max-width: 420px; margin: 0 auto; line-height: 1.8; }

        /* ── GRID ── */
        .products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem; max-width: 1100px; margin: 0 auto; padding: 2rem 2rem 5rem; }

        /* ── PRODUCT CARD ── */
        .product-card { background: #fff; border: 1px solid var(--cream-dark); border-radius: 4px; overflow: hidden; display: flex; flex-direction: column; transition: box-shadow 0.25s, transform 0.25s; height: 100%; }
        .product-card:hover { box-shadow: 0 8px 32px rgba(26,92,88,0.1); transform: translateY(-2px); }

        /* STRICT IMAGE CONTAINER */
        .product-img {
          position: relative;
          width: 100%;
          height: 220px; 
          background: var(--cream);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 4rem;
          border-bottom: 1px solid var(--cream-dark);
          overflow: hidden; 
        }

        .product-img img {
          width: 100%;
          height: 100%;
          object-fit: cover; 
          object-position: center;
        }

        .product-category { position: absolute; top: 12px; left: 12px; font-size: 0.58rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); background: rgba(250,244,238,0.95); padding: 4px 8px; border-radius: 2px; z-index: 10; }

        .product-body { padding: 1.25rem 1.25rem 0; flex: 1; display: flex; flex-direction: column; }
        .product-name { font-family: 'Cormorant Garamond', serif; font-size: 1.2rem; font-weight: 400; color: var(--teal); margin-bottom: 0.4rem; line-height: 1.2; }
        .product-desc { font-size: 0.78rem; font-weight: 300; color: var(--muted); line-height: 1.7; margin-bottom: 1rem; flex-grow: 1; }
        .product-price { font-family: 'Cormorant Garamond', serif; font-size: 1.5rem; font-weight: 400; color: var(--charcoal); margin-bottom: 1rem; }
        .product-price span { font-family: 'Jost', sans-serif; font-size: 0.7rem; font-weight: 300; color: var(--muted); margin-left: 4px; }

        /* ── QTY + BUY ── */
        .product-footer { padding: 0 1.25rem 1.25rem; display: flex; align-items: center; gap: 0.75rem; }
        .qty-control { display: flex; align-items: center; border: 1px solid var(--cream-dark); border-radius: 2px; overflow: hidden; }
        .qty-btn { width: 32px; height: 38px; background: var(--cream); border: none; cursor: pointer; font-size: 1.1rem; color: var(--teal); display: flex; align-items: center; justify-content: center; transition: background 0.15s; font-family: 'Jost', sans-serif; }
        .qty-btn:hover { background: var(--cream-dark); }
        .qty-input { width: 36px; height: 38px; border: none; border-left: 1px solid var(--cream-dark); border-right: 1px solid var(--cream-dark); text-align: center; font-family: 'Jost', sans-serif; font-size: 0.85rem; color: var(--charcoal); background: #fff; outline: none; }
        
        .buy-btn { flex: 1; height: 38px; background: var(--teal); color: var(--cream); border: none; border-radius: 2px; font-family: 'Jost', sans-serif; font-size: 0.68rem; font-weight: 500; letter-spacing: 0.2em; text-transform: uppercase; cursor: pointer; transition: background 0.2s; }
        .buy-btn:hover { background: var(--teal-dark); }

        /* ── MODAL OVERLAY ── */
        .modal-overlay { position: fixed; inset: 0; background: rgba(20, 40, 38, 0.55); backdrop-filter: blur(3px); z-index: 200; display: flex; align-items: center; justify-content: center; padding: 1rem; animation: fadeIn 0.2s ease; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

        .modal { background: var(--cream); border-radius: 4px; width: 100%; max-width: 460px; max-height: 90vh; overflow-y: auto; animation: slideUp 0.25s ease; position: relative; }
        .modal-close { position: absolute; top: 1rem; right: 1rem; background: none; border: none; font-size: 1.3rem; color: var(--muted); cursor: pointer; line-height: 1; padding: 4px 8px; transition: color 0.2s; }
        .modal-close:hover { color: var(--charcoal); }

        .modal-header { background: var(--teal); padding: 1.5rem 1.5rem 1.2rem; }
        .modal-step-label { font-size: 0.6rem; letter-spacing: 0.3em; text-transform: uppercase; color: rgba(250,244,238,0.5); margin-bottom: 0.4rem; }
        .modal-product-name { font-family: 'Cormorant Garamond', serif; font-size: 1.4rem; font-weight: 300; color: var(--cream); line-height: 1.2; }
        .modal-product-meta { font-size: 0.75rem; font-weight: 300; color: rgba(250,244,238,0.65); margin-top: 0.3rem; }
        .modal-body { padding: 1.5rem; }

        /* ── FORM ── */
        .form-field { margin-bottom: 1.2rem; }
        .form-label { display: block; font-size: 0.65rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); margin-bottom: 0.4rem; }
        .form-input { width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--cream-dark); border-radius: 2px; font-family: 'Jost', sans-serif; font-size: 0.9rem; color: var(--charcoal); background: #fff; outline: none; transition: border-color 0.2s; }
        .form-input:focus { border-color: var(--teal); }
        .form-input.error { border-color: #c0392b; }
        .form-error { font-size: 0.7rem; color: #c0392b; margin-top: 0.3rem; }

        /* ── DELIVERY TOGGLE ── */
        .delivery-options { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1.5rem; }
        .delivery-option { border: 1px solid var(--cream-dark); border-radius: 2px; padding: 0.9rem; cursor: pointer; transition: border-color 0.2s, background 0.2s; text-align: center; }
        .delivery-option.active { border-color: var(--teal); background: rgba(26,92,88,0.06); }
        .delivery-option-icon { font-size: 1.4rem; margin-bottom: 0.3rem; }
        .delivery-option-label { font-size: 0.72rem; font-weight: 500; color: var(--teal); letter-spacing: 0.05em; }
        .delivery-option-sub { font-size: 0.65rem; color: var(--muted); margin-top: 2px; }

        /* ── ORDER SUMMARY ── */
        .order-summary { background: #fff; border: 1px solid var(--cream-dark); border-radius: 2px; padding: 1rem; margin-bottom: 1.5rem; display: flex; justify-content: space-between; align-items: center; }
        .order-summary-label { font-size: 0.72rem; color: var(--muted); font-weight: 300; }
        .order-summary-total { font-family: 'Cormorant Garamond', serif; font-size: 1.6rem; font-weight: 400; color: var(--teal); }

        /* ── ACTION BTN ── */
        .modal-action-btn { width: 100%; padding: 1rem; background: var(--gold); color: #fff; border: none; border-radius: 2px; font-family: 'Jost', sans-serif; font-size: 0.72rem; font-weight: 500; letter-spacing: 0.22em; text-transform: uppercase; cursor: pointer; transition: background 0.2s; }
        .modal-action-btn:hover { background: var(--gold-light); }
        .modal-action-btn.teal { background: var(--teal); }
        .modal-action-btn.teal:hover { background: var(--teal-dark); }
        .modal-action-btn.whatsapp { background: #25D366; }
        .modal-action-btn.whatsapp:hover { background: #1ebe5a; }

        /* ── PAYMENT SCREEN ── */
        .account-card { background: var(--teal); border-radius: 4px; padding: 1.5rem; margin-bottom: 1.2rem; text-align: center; }
        .account-card-label { font-size: 0.6rem; letter-spacing: 0.3em; text-transform: uppercase; color: rgba(250,244,238,0.5); margin-bottom: 0.8rem; }
        .account-number { font-family: 'Cormorant Garamond', serif; font-size: 2.2rem; font-weight: 400; color: var(--cream); letter-spacing: 0.12em; margin-bottom: 0.3rem; }
        .account-bank { font-size: 0.78rem; color: rgba(250,244,238,0.7); font-weight: 300; }
        .account-name { font-size: 0.82rem; color: var(--gold-light); margin-top: 0.3rem; font-weight: 500; }
        .payment-note { font-size: 0.78rem; font-weight: 300; color: var(--muted); line-height: 1.7; text-align: center; margin-bottom: 1.5rem; }
        .payment-note strong { color: var(--charcoal); font-weight: 500; }

        /* ── DONE ── */
        .done-screen { text-align: center; padding: 2rem 1.5rem; }
        .done-icon { font-size: 3rem; margin-bottom: 1rem; }
        .done-title { font-family: 'Cormorant Garamond', serif; font-size: 1.8rem; font-weight: 300; color: var(--teal); margin-bottom: 0.5rem; }
        .done-body { font-size: 0.82rem; font-weight: 300; color: var(--muted); line-height: 1.8; margin-bottom: 1.5rem; }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .nav { padding: 0 1.5rem; }
          .nav-links { display: none; }
          .hamburger { display: flex; }
        }

        @media (max-width: 600px) {
          .products-grid { padding: 1.5rem 1rem 4rem; gap: 1rem; }
          .shop-header { padding: 6rem 1.25rem 1.5rem; }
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

      {/* PAGE HEADER */}
      <div className="shop-header">
        <p className="shop-header-eyebrow">✦ Curated Wellness Products</p>
        <h1>The Spa Shop</h1>
        <p>Premium skincare, supplements, and wellness items brought to you from our treatment rooms.</p>
      </div>

      {/* PRODUCTS GRID */}
      <div className="products-grid">
        {PRODUCTS.map((p) => (
          <div className="product-card" key={p.id}>
            
            {/* STRICT IMAGE CONTAINER */}
            <div className="product-img">
              <span className="product-category">{p.category}</span>
              {p.image ? (
                <img src={p.image} alt={p.name} />
              ) : (
                <>{p.emoji}</>
              )}
            </div>

            <div className="product-body">
              <div className="product-name">{p.name}</div>
              <div className="product-desc">{p.description}</div>
              <div className="product-price">
                {fmt(p.price)} <span>/ unit</span>
              </div>
            </div>
            
            <div className="product-footer">
              <div className="qty-control">
                <button className="qty-btn" onClick={() => setQty(p.id, getQty(p.id) - 1)}>−</button>
                <input
                  className="qty-input"
                  type="number"
                  min="1"
                  max="99"
                  value={getQty(p.id)}
                  onChange={(e) => setQty(p.id, e.target.value)}
                />
                <button className="qty-btn" onClick={() => setQty(p.id, getQty(p.id) + 1)}>+</button>
              </div>
              <button className="buy-btn" onClick={() => openOrder(p)}>Buy Now</button>
            </div>
          </div>
        ))}
      </div>

      {/* ── MODAL ── */}
      {step !== "idle" && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className="modal">
            <button className="modal-close" onClick={closeModal} aria-label="Close">✕</button>

            {/* MODAL HEADER */}
            <div className="modal-header">
              <p className="modal-step-label">
                {step === "form" && "Step 1 of 2 — Your Details"}
                {step === "payment" && "Step 2 of 2 — Make Payment"}
                {step === "done" && "Order Confirmed"}
              </p>
              <div className="modal-product-name">{selectedProduct?.name}</div>
              <div className="modal-product-meta">
                Qty: {getQty(selectedProduct?.id)} · Total: {fmt(total)}
              </div>
            </div>

            {/* STEP 1 — FORM */}
            {step === "form" && (
              <div className="modal-body">
                <div className="form-field">
                  <label className="form-label">Your Full Name</label>
                  <input
                    className={`form-input${errors.name ? " error" : ""}`}
                    placeholder="e.g. Adesola Bello"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  {errors.name && <p className="form-error">{errors.name}</p>}
                </div>

                <div className="form-field">
                  <label className="form-label">WhatsApp Number</label>
                  <input
                    className={`form-input${errors.phone ? " error" : ""}`}
                    placeholder="e.g. 08012345678"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                  {errors.phone && <p className="form-error">{errors.phone}</p>}
                </div>

                <div className="form-field">
                  <label className="form-label">Delivery Option</label>
                  <div className="delivery-options">
                    <div
                      className={`delivery-option${form.delivery === "pickup" ? " active" : ""}`}
                      onClick={() => setForm({ ...form, delivery: "pickup" })}
                    >
                      <div className="delivery-option-icon">🏪</div>
                      <div className="delivery-option-label">Store Pickup</div>
                      <div className="delivery-option-sub">Collect at our spa</div>
                    </div>
                    <div
                      className={`delivery-option${form.delivery === "delivery" ? " active" : ""}`}
                      onClick={() => setForm({ ...form, delivery: "delivery" })}
                    >
                      <div className="delivery-option-icon">🚚</div>
                      <div className="delivery-option-label">Home Delivery</div>
                      <div className="delivery-option-sub">Delivered to you</div>
                    </div>
                  </div>
                </div>

                <div className="order-summary">
                  <div>
                    <div className="order-summary-label">Amount to Pay</div>
                    <div style={{ fontSize: "0.7rem", color: "var(--muted)", marginTop: 2 }}>
                      {getQty(selectedProduct?.id)} × {fmt(selectedProduct?.price)}
                    </div>
                  </div>
                  <div className="order-summary-total">{fmt(total)}</div>
                </div>

                <button className="modal-action-btn" onClick={goToPayment}>
                  Proceed to Payment →
                </button>
              </div>
            )}

            {/* STEP 2 — PAYMENT */}
            {step === "payment" && (
              <div className="modal-body">
                <div className="account-card">
                  <p className="account-card-label">Transfer to this account</p>
                  <div className="account-number">{ACCOUNT_NUMBER}</div>
                  <div className="account-bank">{BANK_NAME}</div>
                  <div className="account-name">{ACCOUNT_NAME}</div>
                </div>

                <p className="payment-note">
                  Please transfer exactly <strong>{fmt(total)}</strong> to the account above.
                  Once your transfer is confirmed, click the button below and we'll verify your payment on WhatsApp.
                </p>

                <div className="order-summary" style={{ marginBottom: "1rem" }}>
                  <div>
                    <div className="order-summary-label">Order Summary</div>
                    <div style={{ fontSize: "0.72rem", color: "var(--charcoal)", marginTop: 4 }}>
                      {selectedProduct?.name} × {getQty(selectedProduct?.id)}
                    </div>
                    <div style={{ fontSize: "0.68rem", color: "var(--muted)", marginTop: 2 }}>
                      {form.delivery === "delivery" ? "🚚 Home Delivery" : "🏪 Store Pickup"} · {form.name}
                    </div>
                  </div>
                  <div className="order-summary-total">{fmt(total)}</div>
                </div>

                <button className="modal-action-btn whatsapp" onClick={handlePaid}>
                  ✅ I Have Paid — Send Receipt on WhatsApp
                </button>

                <p style={{ textAlign: "center", fontSize: "0.65rem", color: "var(--muted)", marginTop: "0.75rem" }}>
                  You'll be taken to WhatsApp to confirm your order.
                </p>
              </div>
            )}

            {/* DONE */}
            {step === "done" && (
              <div className="done-screen">
                <div className="done-icon">🎉</div>
                <div className="done-title">Thank you, {form.name.split(" ")[0]}!</div>
                <p className="done-body">
                  Your payment receipt has been sent to our team on WhatsApp.
                  We'll confirm your order and reach out shortly.
                </p>
                <button className="modal-action-btn teal" onClick={closeModal}>
                  Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}