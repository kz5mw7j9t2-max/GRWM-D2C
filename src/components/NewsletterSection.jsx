import React, { useState } from 'react';
import './NewsletterSection.css';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="klaviyo-form-section" id="newsletter">
      <div className="info__block-container">
        <div className="info__block">
          <span className="info__block-title">HOW I GRWM</span>
          <div className="info__block-text-container">
            <h2 className="info__block-text">Join</h2>
            <h2 className="info__block-sub_text">the GRWM Club</h2>
          </div>
        </div>
        <span className="info__block-description">
          For exclusive offers, giveaways, and wellness tips
        </span>
      </div>

      <div className="klaviyo-form-wrapper">
        {submitted ? (
          <div className="klaviyo-form-success" role="status">
            Welcome to the GRWM Club! Check your inbox for exclusive offers and wellness tips.
          </div>
        ) : (
          <form className="klaviyo-form" onSubmit={handleSubmit}>
            <label htmlFor="ryze-club-email" className="visually-hidden">
              Email address
            </label>
            <input
              id="ryze-club-email"
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit">SUBSCRIBE</button>
          </form>
        )}
      </div>
    </section>
  );
}
