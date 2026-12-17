import React from 'react';
import './WhoWeAre.css';
import storyImage from '../../images/story.jpg';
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
              <img src={storyImage} alt="GRWM founders sharing their story" />
            </div>
            <div className="media-with-text__text" style={{ backgroundColor: '#f9f1e9' }}>
              <h2 className="media-with-text__title">Learn More About Us</h2>
              <p className="media-with-text__paragraphs">
                For years, both of us ran on coffee. Our coffee consumption became a dependency that actually made us
                anxious and unsettled. <strong>We knew we needed better, so we made it.</strong>
                <br />
                <br />
                We&apos;re Andrée and Rashad, founders of GRWM, and we&apos;re here for a very simple reason: to share
                the daily ritual that has transformed our lives for the better, with all of you.
              </p>
              <a href="https://www.ryzesuperfoods.com/pages/our-story" className="media-with-text__button">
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
              <a href="https://www.ryzesuperfoods.com/pages/brandambassdor" className="media-with-text__button">
                VIEW MORE
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
