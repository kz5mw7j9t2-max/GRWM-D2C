import React from 'react';
import './InfiniteBanner.css';

const ITEMS = [
  {
    icon: 'https://www.ryzesuperfoods.com/cdn/shop/t/2676/assets/icon-happiness-booster.svg?v=103757111461692086351785257429',
    text: 'Happiness Booster',
  },
  {
    icon: 'https://www.ryzesuperfoods.com/cdn/shop/t/2676/assets/icon-sharp-focus.svg?v=76233510060313435561785257430',
    text: 'Sharp Focus',
  },
  {
    icon: 'https://www.ryzesuperfoods.com/cdn/shop/t/2676/assets/icon-gut-health.svg?v=159893939360688982451785257429',
    text: 'Gut Health',
  },
];

export default function InfiniteBanner() {
  const repeated = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];

  return (
    <div className="unit-203_infinite-carousel-banner-section" aria-hidden="true">
      <div className="unit203_scroller" data-animated="true" data-direction="left" data-speed="fast">
        <div className="unit203_scroller__inner">
          {repeated.map((item, idx) => (
            <div className="unit-203_infinite-carousel-item" key={`${item.text}-${idx}`}>
              <img src={item.icon} alt={item.text} />
              <p className="unit-203_infinite-carousel-text">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
