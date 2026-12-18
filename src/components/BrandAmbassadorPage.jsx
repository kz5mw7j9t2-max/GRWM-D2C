import React, { useState } from 'react';
import './BrandAmbassadorPage.css';
import ambassadorHeroImage from '../../images/ambassador.jpg';
import faqCoffeeImage from '../../images/story.jpg';
import creatorFeatureImage from '../../images/founder.jpg';
import reviewAvatar1 from '../../images/reviews/review-avatar-1.jpg';
import reviewAvatar2 from '../../images/reviews/review-avatar-2.jpg';
import reviewAvatar3 from '../../images/reviews/review-avatar-3.jpg';

const PERKS = [
  {
    title: 'Commission',
    description: 'Earn commission and potentially grow into a paid partner.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M14.5 9a2.5 2.5 0 0 0-5 0c0 2 5 1.5 5 3.5a2.5 2.5 0 0 1-5 0" />
        <path d="M12 6.5v11" />
      </svg>
    ),
  },
  {
    title: 'Free GRWM',
    description: 'Get complimentary blends to taste and share with your community.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 12v10H4V12" />
        <path d="M2 7h20v5H2z" />
        <path d="M12 22V7" />
        <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
        <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
      </svg>
    ),
  },
  {
    title: 'Active Network',
    description: 'Become a leading member in our growing community.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

const FAQ_ITEMS = [
  {
    question: 'How can I apply?',
    answer:
      'You’re one click away from starting our easy, breezy application to become a GRWM Brand Ambassador. Click the Apply Now button above to get started!',
  },
  {
    question: 'When can I expect to hear back?',
    answer: 'Once you submit your application, you can expect to hear back from us in one week.',
  },
  {
    question: 'How will I know if I qualify?',
    answer:
      'We welcome everyone to apply! We choose ambassadors based on a variety of factors. The only requirements are you must be located in the US and be 18+ years of age. If you think you’d be a good fit, we’d love to hear from you!',
  },
];

const CREATOR_STORIES = [
  {
    title: '“Obsessed with the coffee!”',
    quote: '“Low-acid specialty coffee—smooth taste meets happy gut!”',
    image: reviewAvatar1,
    alt: 'GRWM ambassador sharing morning iced coffee ritual',
  },
  {
    title: '“Rise & Shine Delivers!”',
    quote: '“Smooth energy, no crash, pure focus—love it!”',
    image: reviewAvatar2,
    alt: 'GRWM ambassador enjoying Rise & Shine Blend',
  },
  {
    title: '“Calm and clarity!”',
    quote: '“Cozy Golden Hour mornings, energizing Rise & Shine. No crash, just clarity!”',
    image: reviewAvatar3,
    alt: 'GRWM ambassador holding a warm mug of Golden Hour Blend',
  },
  {
    title: '“Magic in a Mug!”',
    quote: '“Smooth energy, no jitters—love the gentle roast!”',
    image: ambassadorHeroImage,
    alt: 'GRWM creator preparing daily coffee ritual',
  },
];

function ArrowIcon() {
  return (
    <span className="grwm-ambassador-cta__arrow" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14" />
        <path d="M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

export default function BrandAmbassadorPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [modalMode, setModalMode] = useState(null); // 'apply' | 'signin' | 'contact' | null
  const [submitted, setSubmitted] = useState(false);

  const openModal = (mode) => {
    setSubmitted(false);
    setModalMode(mode);
  };

  const closeModal = () => {
    setModalMode(null);
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="grwm-ambassador-page">
      {/* 1. Hero Section */}
      <section
        className="grwm-ambassador-hero"
        style={{ backgroundImage: `url(${ambassadorHeroImage})` }}
      >
        <div className="grwm-ambassador-hero__overlay" />
        <div className="grwm-ambassador-container grwm-ambassador-hero__inner">
          <div className="grwm-ambassador-hero__content">
            <p className="grwm-ambassador-hero__eyebrow">JOIN THE FAMILY</p>
            <h1 className="grwm-ambassador-hero__title">Become a GRWM Brand Ambassador</h1>
            <p className="grwm-ambassador-hero__subtitle">
              If you love connecting your community with coffee that helps them feel better, we&apos;d love to hear from
              you! As a GRWM Brand Ambassador you&apos;ll create content, share your daily ritual, and get gifted while
              doing it.
            </p>
            <div className="grwm-ambassador-hero__actions">
              <button
                type="button"
                className="grwm-ambassador-cta"
                onClick={() => openModal('apply')}
              >
                Apply Now
                <ArrowIcon />
              </button>
              <button
                type="button"
                className="grwm-ambassador-hero__signin"
                onClick={() => openModal('signin')}
              >
                Already have an account? Sign in
              </button>
            </div>
          </div>
          <div aria-hidden="true" />
        </div>
      </section>

      {/* 2. 3-Column Benefits Bar */}
      <section className="grwm-ambassador-perks" aria-label="Ambassador benefits">
        <div className="grwm-ambassador-container grwm-ambassador-perks__grid">
          {PERKS.map((perk) => (
            <div key={perk.title} className="grwm-ambassador-perk">
              <div className="grwm-ambassador-perk__icon">{perk.icon}</div>
              <div className="grwm-ambassador-perk__text">
                <h2 className="grwm-ambassador-perk__title">{perk.title}</h2>
                <p className="grwm-ambassador-perk__desc">{perk.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FAQ Split Section */}
      <section className="grwm-ambassador-faq-section" id="ambassador-faq">
        <div className="grwm-ambassador-container grwm-ambassador-faq-grid">
          <div className="grwm-ambassador-faq__media">
            <img
              src={faqCoffeeImage}
              alt="Freshly brewed GRWM specialty coffee ritual"
            />
          </div>

          <div className="grwm-ambassador-faq__content">
            <div className="grwm-ambassador-faq__header">
              <p className="grwm-ambassador-eyebrow">ANY QUESTIONS?</p>
              <h2 className="grwm-ambassador-heading">
                Frequently Asked <span>Questions</span>
              </h2>
              <p className="grwm-ambassador-lead">
                Everything you need to know about becoming a GRWM brand ambassador.
              </p>
            </div>

            <div className="grwm-ambassador-accordion">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className={`grwm-ambassador-accordion__item${isOpen ? ' grwm-ambassador-accordion__item--open' : ''}`}
                  >
                    <button
                      type="button"
                      className="grwm-ambassador-accordion__trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    >
                      <span>{item.question}</span>
                      <svg
                        className="grwm-ambassador-accordion__chevron"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                    {isOpen && (
                      <div className="grwm-ambassador-accordion__panel">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. What To Expect Quote Card */}
      <section className="grwm-ambassador-quote-section">
        <div className="grwm-ambassador-container">
          <div className="grwm-ambassador-quote-card">
            <p className="grwm-ambassador-quote-card__eyebrow">What To Expect</p>
            <blockquote className="grwm-ambassador-quote-card__quote">
              “Working with the creators in our GRWM community is a true pleasure. The close, collaborative environment
              we share is essential to our growth. Together, we cultivate relationships that help us all reach new
              heights.”
            </blockquote>
            <p className="grwm-ambassador-quote-card__author">Lily Archibald, Founder of GRWM</p>
          </div>
        </div>
      </section>

      {/* 5. Get Rewarded As A Creator */}
      <section className="grwm-ambassador-creator-section">
        <div className="grwm-ambassador-container">
          <div className="grwm-ambassador-creator-card">
            <div className="grwm-ambassador-creator-card__content">
              <div>
                <p className="grwm-ambassador-creator-card__eyebrow">Get Started Today</p>
                <h2 className="grwm-ambassador-creator-card__title">Get Rewarded As A Creator</h2>
                <p className="grwm-ambassador-creator-card__copy">
                  It pays to love GRWM. Review products, share your experience, and earn freebies. (It’s that easy.)
                </p>
              </div>
              <div className="grwm-ambassador-creator-card__actions">
                <button
                  type="button"
                  className="grwm-ambassador-cta"
                  onClick={() => openModal('apply')}
                >
                  Apply Now
                  <ArrowIcon />
                </button>
                <p className="grwm-ambassador-creator-card__note">
                  You must be 18 years or older &amp; live within the US to apply.
                </p>
              </div>
            </div>

            <div className="grwm-ambassador-creator-card__media">
              <img
                src={creatorFeatureImage}
                alt="Lily Archibald enjoying a cup of GRWM coffee"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Create. Share. Earn. — Level Up Your Love of GRWM */}
      <section className="grwm-ambassador-stories-section">
        <div className="grwm-ambassador-container grwm-ambassador-stories__inner">
          <div className="grwm-ambassador-stories__header">
            <p className="grwm-ambassador-eyebrow">Create. Share. Earn.</p>
            <h2 className="grwm-ambassador-heading">
              Level Up Your <span>Love of GRWM</span>
            </h2>
          </div>

          <div className="grwm-ambassador-stories__grid">
            {CREATOR_STORIES.map((story) => (
              <article key={story.title} className="grwm-ambassador-story-card">
                <img className="grwm-ambassador-story-card__img" src={story.image} alt={story.alt} />
                <div className="grwm-ambassador-story-card__gradient" />
                <div className="grwm-ambassador-story-card__play" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="7 4 20 12 7 20 7 4" />
                  </svg>
                </div>
                <div className="grwm-ambassador-story-card__body">
                  <h3 className="grwm-ambassador-story-card__title">{story.title}</h3>
                  <p className="grwm-ambassador-story-card__quote">{story.quote}</p>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="grwm-ambassador-cta"
            onClick={() => openModal('apply')}
          >
            Apply Now
            <ArrowIcon />
          </button>
        </div>
      </section>

      {/* 7. Get in Touch */}
      <section className="grwm-ambassador-contact-section">
        <div className="grwm-ambassador-contact__inner">
          <h2 className="grwm-ambassador-heading">
            Get in <span>Touch</span>
          </h2>
          <p className="grwm-ambassador-lead">
            Have questions we didn’t answer? Click the button below to reach out, and someone from our team will respond
            as soon as possible.
          </p>
          <button
            type="button"
            className="grwm-ambassador-cta"
            onClick={() => openModal('contact')}
          >
            Contact Us
            <ArrowIcon />
          </button>
        </div>
      </section>

      {/* Interactive Modal for Apply / Sign In / Contact */}
      {modalMode && (
        <div className="grwm-ambassador-modal-backdrop" onClick={closeModal} role="presentation">
          <div
            className="grwm-ambassador-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ambassador-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="grwm-ambassador-modal__close"
              onClick={closeModal}
              aria-label="Close modal"
            >
              ✕
            </button>

            {submitted ? (
              <div className="grwm-ambassador-form__success">
                <h3>
                  {modalMode === 'signin'
                    ? 'Sign-In Link Sent'
                    : modalMode === 'contact'
                      ? 'Message Received!'
                      : 'Application Submitted!'}
                </h3>
                <p>
                  {modalMode === 'signin'
                    ? 'Check your email for your GRWM Ambassador Portal sign-in link.'
                    : modalMode === 'contact'
                      ? 'Thanks for reaching out! Someone from the GRWM team will reply shortly.'
                      : 'Thank you for applying to the GRWM Brand Ambassador Program! You can expect to hear back from us within one week.'}
                </p>
              </div>
            ) : modalMode === 'signin' ? (
              <>
                <h2 className="grwm-ambassador-modal__title" id="ambassador-modal-title">
                  Ambassador Sign In
                </h2>
                <p className="grwm-ambassador-modal__subtitle">
                  Enter your email to receive a one-click sign-in link for your GRWM Ambassador dashboard.
                </p>
                <form className="grwm-ambassador-form" onSubmit={handleSubmit}>
                  <div className="grwm-ambassador-form__field">
                    <label htmlFor="ambassador-signin-email">Email Address</label>
                    <input id="ambassador-signin-email" type="email" required placeholder="you@example.com" />
                  </div>
                  <button type="submit" className="grwm-ambassador-cta">
                    Send Sign-In Link
                    <ArrowIcon />
                  </button>
                </form>
              </>
            ) : modalMode === 'contact' ? (
              <>
                <h2 className="grwm-ambassador-modal__title" id="ambassador-modal-title">
                  Get in Touch
                </h2>
                <p className="grwm-ambassador-modal__subtitle">
                  Questions about our Brand Ambassador Program? Send us a note below.
                </p>
                <form className="grwm-ambassador-form" onSubmit={handleSubmit}>
                  <div className="grwm-ambassador-form__field">
                    <label htmlFor="ambassador-contact-name">Name</label>
                    <input id="ambassador-contact-name" type="text" required placeholder="Your name" />
                  </div>
                  <div className="grwm-ambassador-form__field">
                    <label htmlFor="ambassador-contact-email">Email</label>
                    <input id="ambassador-contact-email" type="email" required placeholder="you@example.com" />
                  </div>
                  <div className="grwm-ambassador-form__field">
                    <label htmlFor="ambassador-contact-msg">Message</label>
                    <textarea id="ambassador-contact-msg" rows={4} required placeholder="How can we help?" />
                  </div>
                  <button type="submit" className="grwm-ambassador-cta">
                    Send Message
                    <ArrowIcon />
                  </button>
                </form>
              </>
            ) : (
              <>
                <h2 className="grwm-ambassador-modal__title" id="ambassador-modal-title">
                  Apply to Become a GRWM Ambassador
                </h2>
                <p className="grwm-ambassador-modal__subtitle">
                  Tell us a little about yourself and your daily GRWM ritual.
                </p>
                <form className="grwm-ambassador-form" onSubmit={handleSubmit}>
                  <div className="grwm-ambassador-form__field">
                    <label htmlFor="ambassador-name">Full Name</label>
                    <input id="ambassador-name" type="text" required placeholder="Alex Morgan" />
                  </div>
                  <div className="grwm-ambassador-form__field">
                    <label htmlFor="ambassador-email">Email Address</label>
                    <input id="ambassador-email" type="email" required placeholder="alex@example.com" />
                  </div>
                  <div className="grwm-ambassador-form__field">
                    <label htmlFor="ambassador-handle">Primary Social Handle (TikTok / Instagram / YouTube)</label>
                    <input id="ambassador-handle" type="text" required placeholder="@alexmornings" />
                  </div>
                  <div className="grwm-ambassador-form__field">
                    <label htmlFor="ambassador-blend">Favorite GRWM Blend</label>
                    <select id="ambassador-blend" defaultValue="rise-and-shine">
                      <option value="rise-and-shine">Rise &amp; Shine Blend</option>
                      <option value="all-day-glow">All Day Glow Blend</option>
                      <option value="golden-hour">Golden Hour Blend</option>
                    </select>
                  </div>
                  <div className="grwm-ambassador-form__field">
                    <label htmlFor="ambassador-why">Why do you want to represent GRWM?</label>
                    <textarea
                      id="ambassador-why"
                      rows={3}
                      required
                      placeholder="Share your morning coffee ritual and community..."
                    />
                  </div>
                  <label className="grwm-ambassador-form__checkbox">
                    <input type="checkbox" required />
                    <span>I confirm I am 18 years or older and located within the US.</span>
                  </label>
                  <button type="submit" className="grwm-ambassador-cta">
                    Submit Application
                    <ArrowIcon />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
