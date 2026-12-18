import React from 'react';
import './WhoWeAre.css';
import founderImage from '../../images/founder.jpg';
import ambassadorImage from '../../images/ambassador.jpg';

export default function WhoWeAre() {
  return (
    <section className="media-with-text" id="who-we-are">
      <div className="media-with-text__content">
        <div className="media-with-text__info">
          <div className="info__block-container">
            <div className="info__block">
              <span className="info__block-title">Who We Are</span>
              <div className="info__block-text-container">
                <h2 className="info__block-text">Beyond Your</h2>
                <h2 className="info__block-sub_text">Daily Ritual</h2>
              </div>
            </div>
            <span className="info__block-description">
              We want to help you GRWM in all aspects of life, by offering a daily ritual and community that will help
              you improve day by day, both mentally and physically.
            </span>
          </div>
        </div>

        <div className="media-with-text__wrapper">
          <div className="media-with-text__item">
            <div className="media-with-text__image">
              <img src={founderImage} alt="Lily Archibald, founder of GRWM" />
            </div>
            <div className="media-with-text__text" style={{ backgroundColor: '#f9f1e9' }}>
              <h2 className="media-with-text__title">Learn More About Us</h2>
              <p className="media-with-text__paragraphs">
                For years, I ran on conventional coffee—even though it left my face puffy and gave me anxiety,
                cramps, and stomach aches. <strong>I knew I needed something gentler, so I made it.</strong>
                <br />
                <br />
                I&apos;m Lily Archibald, founder of GRWM. We source premium coffee ethically and roast it fresh within
                the week it ships, and we donate 10% of our profits to women&apos;s health and help organizations.
              </p>
              <a href="/pages/our-story" className="media-with-text__button">
                VIEW MORE
              </a>
            </div>
          </div>

          <div className="media-with-text__item media-with-text__item--reverse">
            <div className="media-with-text__image">
              <img
                src={ambassadorImage}
                alt="Become a GRWM ambassador"
              />
            </div>
            <div className="media-with-text__text" style={{ backgroundColor: '#f9f1e9' }}>
              <h2 className="media-with-text__title">Become An Ambassador</h2>
              <p className="media-with-text__paragraphs">
                Meet the GRWM Brand Ambassador Program — a community of coffee lovers who want to earn more with GRWM.
                Enjoy discounts for your followers, commission earnings on the sales you drive, first access to product
                launches, and more! If you’re already sharing your GRWM routine, you’re in the right place.
              </p>
              <a href="/pages/brand-ambassador" className="media-with-text__button">
                VIEW MORE
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
