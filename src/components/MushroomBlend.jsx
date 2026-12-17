import React from 'react';
import './MushroomBlend.css';

const INGREDIENTS = [
  {
    benefit: 'For Everyday Energy',
    name: 'Cordyceps',
    description: 'Supports natural energy production and helps you feel ready for your day',
    img: 'https://www.ryzesuperfoods.com/cdn/shop/files/Mushroom_3.png?v=1736871771',
  },
  {
    benefit: 'For focus',
    name: "Lion's Mane",
    description: 'Supports focus, mental clarity, and cognitive function',
    img: 'https://www.ryzesuperfoods.com/cdn/shop/files/Mushroom_6.png?v=1736871825',
  },
  {
    benefit: 'For Mood',
    name: 'Reishi',
    description: 'Supports relaxation and a sense of calm.',
    img: 'https://www.ryzesuperfoods.com/cdn/shop/files/Mushroom_2.png?v=1736871919',
  },
  {
    benefit: 'For Gut Health',
    name: 'Turkey Tail',
    description: 'Supports digestive health and a healthy gut microbiome.',
    img: 'https://www.ryzesuperfoods.com/cdn/shop/files/Mushroom_1.png?v=1736871957',
  },
  {
    benefit: 'For Immune Support',
    name: 'Shiitake',
    description: 'Promotes metabolic function and supports the immune system.',
    img: 'https://www.ryzesuperfoods.com/cdn/shop/files/Mushroom_4.png?v=1736872267',
  },
  {
    benefit: 'For Antioxidant Support',
    name: 'King Trumpet',
    description: "Naturally contains antioxidants that support the body's defenses against oxidative stress.",
    img: 'https://www.ryzesuperfoods.com/cdn/shop/files/Mushroom_5.png?v=1736872302',
  },
  {
    benefit: 'FOR GUT COMFORT',
    name: 'ORGANIC FIBER',
    description: 'Our gentle fiber blend supports digestive health & a balanced gut microbiome.',
    img: 'https://www.ryzesuperfoods.com/cdn/shop/files/Image_10982c31-1fbd-4b68-a492-a6da05706f46.png?v=1758025861',
  },
];

export default function MushroomBlend() {
  return (
    <section className="unit203_detailed-mushroom-section" id="mushroom-benefits">
      <div className="info__block-container">
        <div className="info__block">
          <span className="info__block-title">Superfood Ingredients</span>
          <div className="info__block-text-container">
            <h2 className="info__block-text">Our Certified Organic,</h2>
            <h2 className="info__block-sub_text">6-Mushroom Blend</h2>
          </div>
        </div>
        <span className="info__block-description">
          Each organic mushroom in our blend was carefully handpicked for its distinct health benefits, to address your
          physical and mental wellbeing as well as everything in between.
        </span>
      </div>

      <div className="unit203_detailed-mushroom-grid">
        {INGREDIENTS.map((item) => (
          <div
            className="unit203_mushroom-card"
            key={item.name}
            style={{ backgroundImage: `url(${item.img})` }}
          >
            <div className="unit203_mushroom-card-content">
              <div className="unit203_mushroom-card-titles">
                <h3 className="unit203_mushroom-card-benefit">{item.benefit}</h3>
                <h4 className="unit203_mushroom-card-name">{item.name}</h4>
              </div>
              <p className="unit203_mushroom-card-description">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="cta-button-container mushroom-cta">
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
    </section>
  );
}
