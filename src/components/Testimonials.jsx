import React, { useRef, useState } from 'react';
import './Testimonials.css';
import reviewAvatar1 from '../../images/reviews/review-avatar-1.jpg';
import reviewAvatar2 from '../../images/reviews/review-avatar-2.jpg';
import reviewAvatar3 from '../../images/reviews/review-avatar-3.jpg';

const REVIEWS = [
  {
    name: 'Rachel A.',
    title: 'MUST-HAVE FOR ENERGY AND GUT HEALTH',
    quote:
      'Highly, highly recommend trying this. It tastes so good and has ingredients for immune support, focus, and gut health! Plus I can drink this during the day and still sleep soundly at night since it only has half the caffeine.',
    image: reviewAvatar1,
  },
  {
    name: 'Adam M.',
    title: 'I FEEL AMAZING',
    quote:
      'Just 8 simple ingredients. Coffee that provides the immune support, sharp focus, supported metabolism and ALL the energy I need to thrive in my Jiu Jitsu career and my day to day.',
    image: reviewAvatar2,
  },
  {
    name: 'Brenda M.',
    title: 'Obsessed with the coffee!',
    quote:
      'As a Momma of 3, I’m always looking for ways to keep my energy up and I found it! GRWM has completely changed the way my days feel.',
    image: reviewAvatar3,
  },
];

export default function Testimonials() {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToSlide = (idx) => {
    const nextIdx = (idx + REVIEWS.length) % REVIEWS.length;
    setActiveIndex(nextIdx);
    if (trackRef.current) {
      const card = trackRef.current.children[nextIdx];
      if (card) {
        trackRef.current.scrollTo({
          left: card.offsetLeft - trackRef.current.offsetLeft,
          behavior: 'smooth',
        });
      }
    }
  };

  return (
    <section className="tm-pdp PDPTestimonials-section" id="reviews">
      <div className="info__block-container">
        <div className="info__block">
          <span className="info__block-title">200K+ Five Star Reviews</span>
          <div className="info__block-text-container">
            <h2 className="info__block-text">Join The</h2>
            <h2 className="info__block-sub_text">GRWM Revolution</h2>
          </div>
        </div>
        <span className="info__block-description">
          Hear from GRWM&apos;rs everywhere who are experiencing the life-changing benefits of mushrooms.
        </span>
        <div className="info__block-reviews-container">
          <img
            className="info__block-reviews-img"
            src="https://www.ryzesuperfoods.com/cdn/shop/files/reviews-stars.png?v=1736537577"
            alt="5 star reviews"
          />
          <span className="info__block-reviews-text">Reviews</span>
        </div>
      </div>

      <div className="tm-pdp__carousel-wrap">
        <div className="tm-pdp__track" ref={trackRef}>
          {REVIEWS.map((review) => (
            <article className="tm-pdp__card" key={review.name}>
              <img className="tm-pdp__card-img" src={review.image} alt={`${review.name} with GRWM coffee`} />
              <div className="tm-pdp__card-content">
                <div className="tm-pdp__card-reviews">
                  <img
                    className="tm-pdp__reviews-img"
                    src="https://www.ryzesuperfoods.com/cdn/shop/files/reviews-stars.png?v=1736537577"
                    alt="Five Star"
                  />
                </div>
                <div className="tm-pdp__card-quote">
                  <span className="tm-pdp__quote-title">{review.title}</span>
                  <p className="tm-pdp__quote-text">{review.quote}</p>
                </div>
                <div className="tm-pdp__card-user">
                  <span className="tm-pdp__user-name">{review.name}</span>
                  <div className="tm-pdp__user-badge">
                    <img
                      className="tm-pdp__badge-icon"
                      src="https://cdn.shopify.com/s/files/1/0247/8597/7449/files/Guarantee-Icon.png"
                      alt="Verified"
                    />
                    <span className="tm-pdp__badge-text">Verified Buyer</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="tm-pdp__controls">
          <button
            type="button"
            className="tm-pdp__nav-btn"
            aria-label="Previous testimonial"
            onClick={() => scrollToSlide(activeIndex - 1)}
          >
            <img
              src="https://www.ryzesuperfoods.com/cdn/shop/files/chevron-left_small.png?v=1354633773085009013"
              alt="Previous"
            />
          </button>
          <div className="tm-pdp__dots">
            {REVIEWS.map((r, i) => (
              <button
                key={r.name}
                type="button"
                className={`tm-pdp__dot ${i === activeIndex ? 'is-active' : ''}`}
                aria-label={`Go to review ${i + 1}`}
                onClick={() => scrollToSlide(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className="tm-pdp__nav-btn"
            aria-label="Next testimonial"
            onClick={() => scrollToSlide(activeIndex + 1)}
          >
            <img
              src="https://www.ryzesuperfoods.com/cdn/shop/files/chevron-right_small.png?v=15530380197500459449"
              alt="Next"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
