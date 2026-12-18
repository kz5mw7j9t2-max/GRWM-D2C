import React, { useState } from 'react';
import './OrderTrackingPage.css';

export default function OrderTrackingPage() {
  const [orderNumber, setOrderNumber] = useState('');
  const [email, setEmail] = useState('');
  const [lookupResult, setLookupResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedOrder = orderNumber.trim() || '#GRWM12345678';
    setLookupResult({
      order: cleanedOrder.startsWith('#') ? cleanedOrder : `#${cleanedOrder}`,
      email: email.trim(),
    });
  };

  return (
    <section className="grwm-tracking-page" aria-labelledby="order-tracking-title">
      <div className="grwm-tracking-container">
        <div className="grwm-tracking-header">
          <p className="grwm-tracking-eyebrow">ORDER TRACKING</p>
          <h1 className="grwm-tracking-title" id="order-tracking-title">
            Where&apos;s my <span>GRWM</span>?
          </h1>
          <p className="grwm-tracking-subtitle">
            Enter your order number and the email you used at checkout to see where your package is.
          </p>
        </div>

        <div className="grwm-tracking-card">
          <form className="grwm-tracking-form" onSubmit={handleSubmit}>
            <div className="grwm-tracking-field">
              <label htmlFor="grwm-order-number">Order number</label>
              <input
                id="grwm-order-number"
                type="text"
                required
                placeholder="#GRWM12345678"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
              />
              <p className="grwm-tracking-helper">
                It&apos;s in your order confirmation email. A tracking number works too.
              </p>
            </div>

            <div className="grwm-tracking-field">
              <label htmlFor="grwm-order-email">Email</label>
              <input
                id="grwm-order-email"
                type="email"
                required
                placeholder="The email you used at checkout"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button type="submit" className="grwm-tracking-submit">
              <span>TRACK MY ORDER</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>

          {lookupResult && (
            <div className="grwm-tracking-result" role="status">
              <div className="grwm-tracking-result__header">
                <span className="grwm-tracking-result__order">Order {lookupResult.order}</span>
                <span className="grwm-tracking-result__badge">Freshly Roasted</span>
              </div>
              <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.5 }}>
                We found your order for <strong>{lookupResult.email}</strong>. Your GRWM coffee is being prepared for
                dispatch and tracking updates will arrive by email.
              </p>
              <div className="grwm-tracking-result__steps">
                <div className="grwm-tracking-step">
                  <strong>1. Confirmed</strong>
                  <span>Order received</span>
                </div>
                <div className="grwm-tracking-step">
                  <strong>2. Roasting</strong>
                  <span>Roasted fresh this week</span>
                </div>
                <div className="grwm-tracking-step">
                  <strong>3. Shipping</strong>
                  <span>Carrier label pending</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <p className="grwm-tracking-footer-note">
          Questions about your order? <a href="mailto:hello@grwmcoffee.com">Contact our team</a>
        </p>
      </div>
    </section>
  );
}
