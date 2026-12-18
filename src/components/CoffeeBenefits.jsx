import React from 'react';
import './CoffeeBenefits.css';

const BENEFIT_TILES = [
  {
    title: 'No More Stomach Aches',
    description:
      'Low-acid, ethically sourced arabica beans roasted fresh each week—gentle on digestion with zero sour reflux or stomach irritation.',
  },
  {
    title: 'Kinder to Period Cramps',
    description:
      'Clean, balanced roasting without harsh fillers or excess acidity that can worsen cramping, pelvic pain, and period discomfort.',
  },
  {
    title: 'Calm Energy, No Anxiety',
    description:
      'A smoother caffeine release without the nervous spike, racing heart, or heightened stress that conventional coffee triggers.',
  },
  {
    title: 'Zero Jitters or Headaches',
    description:
      'Specialty-grade beans free of over-roasted bitterness—steady focus without the shakes, palpitations, or afternoon caffeine headaches.',
  },
  {
    title: 'Less Puffy Face & Bloating',
    description:
      'A gut-friendly daily ritual crafted to support calm digestion and help you wake up feeling lighter, without morning puffiness or bloating.',
  },
  {
    title: 'Steady Focus, No Midday Crash',
    description:
      'Sustained morning clarity without the 2pm slump, irritability, or disrupted sleep—so you never have to give up the ritual you love.',
  },
];

export default function CoffeeBenefits() {
  return (
    <section className="grwm-benefits-section" id="coffee-benefits" aria-labelledby="coffee-benefits-heading">
      <div className="grwm-benefits-container">
        <div className="info__block-container grwm-benefits-header">
          <div className="info__block">
            <span className="info__block-title">Why GRWM Coffee</span>
            <div className="info__block-text-container">
              <h2 className="info__block-text" id="coffee-benefits-heading">
                Coffee Without the
              </h2>
              <h2 className="info__block-sub_text">Side Effects</h2>
            </div>
          </div>
          <span className="info__block-description">
            Every batch is ethically sourced and freshly roasted within the week it ships, so you get rich specialty
            flavor without the stomach aches, cramps, jitters, or afternoon crash.
          </span>
        </div>

        <div className="grwm-benefits-grid">
          {BENEFIT_TILES.map((tile) => (
            <div className="grwm-benefit-tile" key={tile.title}>
              <h3 className="grwm-benefit-tile__title">{tile.title}</h3>
              <p className="grwm-benefit-tile__desc">{tile.description}</p>
            </div>
          ))}
        </div>

        <div className="cta-button-container grwm-benefits-cta">
          <a className="cta-button-with-guarantee" href="/products/organic-coffee#product">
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
    </section>
  );
}
