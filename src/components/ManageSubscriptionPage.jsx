import React, { useState } from 'react';
import './ManageSubscriptionPage.css';
import communityImage from '../../images/ambassador.jpg';

const SUBSCRIPTION_ACTIONS = [
  {
    label: 'Skip',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="5 4 15 12 5 20 5 4" />
        <line x1="19" y1="5" x2="19" y2="19" />
      </svg>
    ),
  },
  {
    label: 'Reschedule',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    label: 'Swap',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="17 1 21 5 17 9" />
        <path d="M3 11V9a4 4 0 0 1 4-4h14" />
        <polyline points="7 23 3 19 7 15" />
        <path d="M21 13v2a4 4 0 0 1-4 4H3" />
      </svg>
    ),
  },
  {
    label: 'Cancel',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    ),
  },
];

export default function ManageSubscriptionPage() {
  const [email, setEmail] = useState('');
  const [sentTo, setSentTo] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSentTo(email.trim());
    }
  };

  return (
    <section className="grwm-sub-page" aria-labelledby="manage-sub-title">
      <div className="grwm-sub-container">
        <div className="grwm-sub-header">
          <h1 className="grwm-sub-title" id="manage-sub-title">
            Manage Your Subscription
          </h1>
          <p className="grwm-sub-subtitle">
            Enter the email you ordered with and we&apos;ll send you a sign-in code.
          </p>
        </div>

        <div className="grwm-sub-card">
          {sentTo ? (
            <div className="grwm-sub-sent-box" role="status">
              <strong>Sign-in code sent!</strong>
              We sent a 4-digit code to <span>{sentTo}</span>. Check your inbox to access your GRWM subscription
              portal.
            </div>
          ) : (
            <form className="grwm-sub-form" onSubmit={handleSubmit}>
              <input
                type="email"
                required
                aria-label="Email"
                placeholder="Email"
                className="grwm-sub-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="grwm-sub-btn">
                SEND CODE
              </button>
            </form>
          )}

          <div className="grwm-sub-lock-note">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span>No password. Just a 4-digit code sent to your inbox.</span>
          </div>

          <hr className="grwm-sub-divider" />

          <p className="grwm-sub-perks-title">Once you&apos;re in, you can:</p>

          <div className="grwm-sub-actions-row">
            {SUBSCRIPTION_ACTIONS.map((action) => (
              <div key={action.label} className="grwm-sub-action-item">
                <div className="grwm-sub-action-icon">{action.icon}</div>
                <span className="grwm-sub-action-label">{action.label}</span>
              </div>
            ))}
          </div>

          <div className="grwm-sub-notice">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span>
              Make changes <strong>at least 48 hours before your billing date</strong> to affect your next order.
            </span>
          </div>
        </div>

        <div className="grwm-sub-links">
          <span>
            Just checking a delivery? <a href="/pages/order-tracking">Track your order →</a>
          </span>
          <span>
            Questions? <a href="/#faq">Visit the Help Center →</a>
          </span>
        </div>

        <div className="grwm-sub-community">
          <div className="grwm-sub-community__media">
            <img src={communityImage} alt="GRWM coffee community ritual" />
            <div className="grwm-sub-community__media-overlay">
              <p className="grwm-sub-community__media-title">How I GRWM</p>
              <p className="grwm-sub-community__media-sub">A group for you, by you</p>
            </div>
          </div>

          <div className="grwm-sub-community__body">
            <h2 className="grwm-sub-community__heading">JOIN HOW I GRWM</h2>
            <p className="grwm-sub-community__copy">
              Your favorite corner on the Internet. For exclusive offers, giveaways, tips and tricks to perfect your
              GRWM ritual, recipes &amp; connecting with fellow GRWM&apos;ers.
            </p>
            <a href="/pages/brand-ambassador" className="grwm-sub-community__cta">
              <span>JOIN THE COMMUNITY</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
