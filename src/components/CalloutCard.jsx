import React, { useState } from 'react';
import riseAndShineImage from '../../images/products/GRWM-Rise-and-Shine-Blend.png';
import allDayGlowImage from '../../images/products/GRWM-All-Day-Glow-Blend.png';
import goldenHourImage from '../../images/products/GRWM-Golden-Hour-Blend.png';
import './CalloutCard.css';

const PRODUCTS = [
  {
    name: 'Rise & Shine Blend', image: riseAndShineImage, eyebrow: 'Meet your morning match',
    description: 'A bright, balanced coffee with a smooth finish and plenty of feel-good energy to start your day.',
    notes: ['Citrus', 'Toffee', 'Dark chocolate'], caffeine: '~80 mg caffeine', color: '#dceee5',
  },
  {
    name: 'All Day Glow Blend', image: allDayGlowImage, eyebrow: 'Your everyday favorite',
    description: 'A smooth, easy-drinking coffee made for steady energy and a bright, balanced everyday ritual.',
    notes: ['Citrus', 'Toffee', 'Dark chocolate'], caffeine: '~70 mg caffeine', color: '#f5dce3',
  },
  {
    name: 'Golden Hour Blend', image: goldenHourImage, eyebrow: 'Slow down and savor',
    description: 'A cozy, full-bodied roast with a mellow finish—made for unhurried mornings and golden afternoons.',
    notes: ['Citrus', 'Toffee', 'Dark chocolate'], caffeine: '~60 mg caffeine', color: '#e8def1',
  },
];

function CartIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M3 5h4l2.6 14.2a2 2 0 0 0 2 1.6h11.8a2 2 0 0 0 1.9-1.4L28 10H9" />
      <circle cx="13" cy="26" r="1.6" /><circle cx="23" cy="26" r="1.6" />
    </svg>
  );
}

const BENEFITS = [
  { label: 'caffeine', icon: <path d="M5 13h16v5a8 8 0 0 1-16 0v-5Zm16 2h2a4 4 0 0 1 0 8h-3M8 4c0 3 3 3 3 6M14 4c0 3 3 3 3 6" /> },
  { label: 'Organic ingredients', icon: <path d="M25 4C14 5 7 10 6 22c7 1 15-2 19-18ZM7 25c4-6 8-10 14-14" /> },
  { label: 'Gluten free', icon: <path d="m16 4 1.8 5.2L23 11l-5.2 1.8L16 18l-1.8-5.2L9 11l5.2-1.8L16 4Zm8 12 1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3ZM7 18l1.2 3.8L12 23l-3.8 1.2L7 28l-1.2-3.8L2 23l3.8-1.2L7 18Z" /> },
  { label: '100% vegan', icon: <path d="M16 27V14m0 5c-7 0-11-4-11-11 7 0 11 4 11 11Zm0-5c1-6 5-9 11-9 0 6-4 10-11 10" /> },
];

export default function CalloutCard({ onAddToCart }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = PRODUCTS[selectedIndex];

  return (
    <section id="how-to-prepare" className="CalloutCard" aria-labelledby="ritual-heading">
      <div className="CalloutCard__inner">
        <div className="CalloutCard__feature">
          <div className="CalloutCard__visual" style={{ '--product-tint': selected.color }}>
            <img src={selected.image} alt={`${selected.name} coffee bag`} />
            <span className="CalloutCard__visualNote CalloutCard__visualNote--top">Smooth, organic<br />artisan coffee</span>
            <span className="CalloutCard__visualNote CalloutCard__visualNote--bottom">Your new<br />daily ritual</span>
          </div>

          <div className="CalloutCard__details" aria-live="polite">
            <div className="CalloutCard__eyebrowRow"><span>{selected.eyebrow}</span><i aria-hidden="true" /></div>
            <h2 id="ritual-heading" className="CalloutCard__headline">Your ritual, made better.</h2>
            <h3 className="CalloutCard__productName">GRWM {selected.name}</h3>
            <p className="CalloutCard__description">{selected.description}</p>

            <div className="CalloutCard__flavor">
              <strong>Flavor notes</strong><span aria-hidden="true" /><em>{selected.notes.join('  •  ')}</em>
            </div>

            <div className="CalloutCard__priceRow"><strong>$24</strong><s>$30</s><span>Save 20%</span></div>

            <button className="CalloutCard__addButton" type="button" onClick={() => onAddToCart?.(selected)}>
              <CartIcon />Add to cart
            </button>

            <div className="CalloutCard__benefits">
              {BENEFITS.map((benefit, index) => (
                <div className="CalloutCard__benefit" key={benefit.label}>
                  <svg viewBox="0 0 32 32" aria-hidden="true">{benefit.icon}</svg>
                  <span>{index === 0 ? selected.caffeine : benefit.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="CalloutCard__products" aria-label="Choose a coffee blend">
          {PRODUCTS.map((product, index) => {
            const isSelected = selectedIndex === index;
            return (
              <button
                type="button"
                className={`CalloutCard__productCard${isSelected ? ' is-selected' : ''}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedIndex(index)}
                key={product.name}
              >
                <img src={product.image} alt="" />
                <span className="CalloutCard__productCardBody">
                  <strong>GRWM<br />{product.name}</strong>
                  <span>{product.description}</span>
                  <span className="CalloutCard__cardPrice"><b>$24</b><s>$30</s><i>Save 20%</i></span>
                </span>
                {isSelected && <span className="CalloutCard__check" aria-label="Selected">✓</span>}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
