import React from 'react';
import './Hero.css';
import grwmChristmasBanner from '../../images/grwm-banner-christmas-sale.png';

export default function Hero() {
  return (
    <section className="unit203_Hero unit203_Hero__index" role="region" aria-label="Hero" id="top">
      <div className="hero_container">
        <div className="hero_content">
          <div className="unit203_Hero-wrapper">
            <div className="unit203_Hero-content">
              <h1 className="unit203_Hero-title r-sh1 r-uppercase">
                Fuel Your <span className="r-sh1 accentColor">Body &amp; Mind</span>
              </h1>
              <h2 className="unit203_Hero-description-title r-h2">CHRISTMAS SALE</h2>
              <h3 className="unit203_Hero-description-subtitle r-h4">
                54% Off Bundles +
                <br />
                Gifts worth $40
              </h3>

              <div id="review-star-container" className="ready">
                <div className="okeReviews-reviewsSummary">
                  <div className="okeReviews-reviewsSummary-starRating">
                    <span className="okeReviews-starRating okeReviews-starRating--small">
                      <span className="okeReviews-a11yText">Rated 4.8 out of 5</span>
                      <span className="okeReviews-starRating-indicator" role="presentation">
                        <span className="okeReviews-starRating-indicator-layer" />
                        <span
                          className="okeReviews-starRating-indicator-layer okeReviews-starRating-indicator-layer--foreground"
                          style={{ width: '97%' }}
                        />
                      </span>
                    </span>
                  </div>
                  <div className="okeReviews-reviewsSummary-ratingCount">
                    <span>223,374 Reviews</span>
                  </div>
                </div>
              </div>

              <div className="cta-button-container">
                <a className="cta-button-with-guarantee" href="https://www.ryzesuperfoods.com/products/mushroom-coffee">
                  TRY GRWM TODAY
                  <img
                    className="arrowIcon"
                    src="https://cdn.shopify.com/s/files/1/0247/8597/7449/files/right-arrow-icon.svg"
                    alt=""
                    aria-hidden="true"
                  />
                </a>
                <div className="textUnderButton">
                  <img
                    className="guranteeIcon"
                    src="https://cdn.shopify.com/s/files/1/0247/8597/7449/files/Guarantee-Icon.png"
                    alt="30-Day Money-Back Guarantee"
                  />
                  <p className="infoText">30-Day Money Back Guarantee</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero_image">
          <a href="https://www.ryzesuperfoods.com/products/mushroom-coffee" className="image_link">
            <img src={grwmChristmasBanner} alt="GRWM Mushroom Coffee Christmas Sale" />
          </a>
        </div>
      </div>
    </section>
  );
}
