import React, { useEffect, useMemo, useState } from 'react';
import './ProductDetail.css';
import riseAndShine from '../../images/products/GRWM-Rise-and-Shine-Blend.png';
import allDayGlow from '../../images/products/GRWM-All-Day-Glow-Blend.png';
import goldenHour from '../../images/products/GRWM-Golden-Hour-Blend.png';
import lifestyle from '../../images/mockup-CTA.png';
import ritual from '../../images/elemnt-mockups/second buy element.jpg';

const BLENDS = [
  {
    name: 'Rise & Shine',
    fullName: 'Rise & Shine Blend',
    image: riseAndShine,
    description: 'Bright, balanced organic coffee with citrus, toffee and dark chocolate notes.',
  },
  {
    name: 'All Day Glow',
    fullName: 'All Day Glow Blend',
    image: allDayGlow,
    description: 'A smooth everyday roast for steady energy and an easy, feel-good ritual.',
  },
  {
    name: 'Golden Hour',
    fullName: 'Golden Hour Blend',
    image: goldenHour,
    description: 'A mellow, full-bodied roast made for slow mornings and golden afternoons.',
  },
];

const BUNDLES = [
  { name: 'Single Bag', price: 24, oldPrice: 30, save: '', perCup: '$0.80', quantity: 1 },
  { name: 'Starter Kit', price: 42, oldPrice: 60, save: 'Save $18', perCup: '$0.70', quantity: 2 },
  { name: 'Ritual Set', price: 57, oldPrice: 90, save: 'Save $33', perCup: '$0.63', quantity: 3, badge: 'BEST DEAL' },
];

function CheckIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10 4 4 8-9" /></svg>;
}

export default function ProductDetail({ onAddToCart }) {
  const [blendIndex, setBlendIndex] = useState(0);
  const [bundleIndex, setBundleIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [remaining, setRemaining] = useState(10 * 60);

  const blend = BLENDS[blendIndex];
  const bundle = BUNDLES[bundleIndex];
  const gallery = useMemo(() => [blend.image, lifestyle, ritual, ...BLENDS.filter((_, i) => i !== blendIndex).map((item) => item.image)], [blend, blendIndex]);
  const percent = Math.round((1 - bundle.price / bundle.oldPrice) * 100);

  useEffect(() => {
    setImageIndex(0);
  }, [blendIndex]);

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining((value) => (value <= 0 ? 10 * 60 : value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const minutes = String(Math.floor(remaining / 60)).padStart(2, '0');
  const seconds = String(remaining % 60).padStart(2, '0');

  const shiftImage = (direction) => {
    setImageIndex((current) => (current + direction + gallery.length) % gallery.length);
  };

  const addToCart = () => onAddToCart?.({
    name: `${blend.fullName} · ${bundle.name}`,
    image: blend.image,
    price: bundle.price,
  });

  return (
    <section className="product-detail" id="product" aria-labelledby="product-title">
      <div className="product-detail__grid">
        <div className="product-gallery">
          <div className="product-gallery__stage">
            <button className="product-gallery__nav product-gallery__nav--prev" type="button" onClick={() => shiftImage(-1)} aria-label="Previous product image">‹</button>
            <img src={gallery[imageIndex]} alt={imageIndex === 0 ? `GRWM ${blend.fullName}` : 'GRWM coffee lifestyle'} />
            <button className="product-gallery__nav product-gallery__nav--next" type="button" onClick={() => shiftImage(1)} aria-label="Next product image">›</button>
          </div>
          <div className="product-gallery__thumbs" aria-label="Product images">
            {gallery.map((image, index) => (
              <button className={index === imageIndex ? 'is-active' : ''} type="button" onClick={() => setImageIndex(index)} key={`${image}-${index}`} aria-label={`View product image ${index + 1}`}>
                <img src={image} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="product-info">
          <div className="product-info__reviews"><span aria-hidden="true">★★★★★</span><a href="#reviews">2,416 Reviews</a></div>
          <h1 id="product-title">Organic Coffee</h1>
          <p className="product-info__description"><strong>30-serving coffee:</strong> Drink one smooth cup daily for steady energy without the harsh acidity or afternoon crash.</p>

          <fieldset className="product-options">
            <legend>Pick Your Blend:</legend>
            <div className="product-options__row product-options__row--blend">
              {BLENDS.map((item, index) => (
                <button type="button" className={index === blendIndex ? 'is-selected' : ''} onClick={() => setBlendIndex(index)} aria-pressed={index === blendIndex} key={item.name}>{item.name}</button>
              ))}
            </div>
          </fieldset>

          <p className="product-info__blend-copy">{blend.description}</p>

          <fieldset className="product-options">
            <legend>Pick Your Bundle:</legend>
            <div className="product-options__row product-options__row--bundle">
              {BUNDLES.map((item, index) => (
                <button type="button" className={index === bundleIndex ? 'is-selected' : ''} onClick={() => setBundleIndex(index)} aria-pressed={index === bundleIndex} key={item.name}>
                  {item.badge && <span className="product-options__badge">{item.badge}</span>}
                  <strong>{item.name}</strong>
                  {item.save && <small>{item.save}</small>}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="product-price" aria-live="polite">
            <span className="product-price__label">HOLIDAY SALE</span>
            <div className="product-price__row"><strong>${bundle.price}</strong><s>${bundle.oldPrice}</s><span>{percent}% OFF TODAY</span></div>
            <small>{bundle.perCup} Per Serving</small>
          </div>

          <div className="product-timer"><span>Sale Ends in</span><strong>00 : {minutes} : {seconds}</strong></div>
          <button className="product-info__cta" type="button" onClick={addToCart}>GET STARTED</button>

          <div className="product-trust" role="list" aria-label="Product guarantees">
            <span role="listitem"><CheckIcon />Ships every 30 days</span>
            <span role="listitem"><CheckIcon />Adjust or cancel anytime</span>
            <span role="listitem"><CheckIcon />Free US shipping</span>
          </div>
        </div>
      </div>
    </section>
  );
}
