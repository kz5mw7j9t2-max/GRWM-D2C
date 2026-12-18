import React, { useMemo, useState } from 'react';
import './CheckoutPage.css';
import riseAndShineImage from '../../images/products/GRWM-Rise-and-Shine-Blend.png';
import allDayGlowImage from '../../images/products/GRWM-All-Day-Glow-Blend.png';

const STARTER_KIT = {
  name: 'GRWM Trio Starter Kit (90 servings)',
  pack: '3-pack',
  price: 49.5,
  compareAt: 92,
  image: allDayGlowImage,
};

export default function CheckoutPage({ cartItems = [], onUpdateCartItems }) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [cartUpdatedMsg, setCartUpdatedMsg] = useState(false);

  // Group flat cartItems array by product name
  const groupedItems = useMemo(() => {
    const map = new Map();
    cartItems.forEach((item) => {
      const key = item.name || 'Rise & Shine Blend';
      const existing = map.get(key);
      if (existing) {
        existing.quantity += 1;
      } else {
        const unitPrice = Number(item.price ?? 24);
        map.set(key, {
          name: key,
          pack: item.pack || '1-pack',
          image: item.image || riseAndShineImage,
          price: unitPrice,
          compareAt: item.compareAt || Math.round(unitPrice * 1.45),
          quantity: 1,
        });
      }
    });
    return Array.from(map.values());
  }, [cartItems]);

  const subtotal = groupedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const setProductQuantity = (name, newQty) => {
    const clamped = Math.max(0, Math.min(99, Number(newQty) || 0));
    const template = groupedItems.find((i) => i.name === name);
    const others = cartItems.filter((i) => (i.name || 'Rise & Shine Blend') !== name);
    if (!template || clamped === 0) {
      onUpdateCartItems?.(others);
      return;
    }
    const rebuilt = [
      ...others,
      ...Array.from({ length: clamped }, () => ({
        name: template.name,
        image: template.image,
        price: template.price,
        compareAt: template.compareAt,
        pack: template.pack,
      })),
    ];
    onUpdateCartItems?.(rebuilt);
  };

  const handleUpgrade = () => {
    onUpdateCartItems?.([
      ...cartItems,
      {
        name: STARTER_KIT.name,
        image: STARTER_KIT.image,
        price: STARTER_KIT.price,
        compareAt: STARTER_KIT.compareAt,
        pack: STARTER_KIT.pack,
      },
    ]);
  };

  const handleUpdateCart = () => {
    setCartUpdatedMsg(true);
    setTimeout(() => setCartUpdatedMsg(false), 2500);
  };

  return (
    <section className="grwm-checkout-page" aria-labelledby="shopping-cart-heading">
      <div className="grwm-checkout-container">
        <h1 className="grwm-checkout-title" id="shopping-cart-heading">
          Shopping Cart
        </h1>

        <div className="grwm-checkout-banner">
          SALE DISCOUNT <strong>AT CHECKOUT</strong>
        </div>

        <div className="grwm-checkout-table-header">
          <span>Product</span>
          <span>Price</span>
          <span>Quantity</span>
          <span>Total</span>
        </div>

        {groupedItems.length === 0 ? (
          <div className="grwm-checkout-empty">
            <p>Your GRWM shopping cart is currently empty.</p>
            <a href="/products/organic-coffee#product" className="grwm-checkout-submit" style={{ textDecoration: 'none', display: 'inline-block' }}>
              SHOP GRWM COFFEE
            </a>
          </div>
        ) : (
          groupedItems.map((item) => {
            const lineTotal = item.price * item.quantity;
            const lineCompare = item.compareAt * item.quantity;
            return (
              <div key={item.name} className="grwm-checkout-row">
                <div className="grwm-checkout-product">
                  <img className="grwm-checkout-product__img" src={item.image} alt={item.name} />
                  <div className="grwm-checkout-product__info">
                    <p className="grwm-checkout-product__name">GRWM {item.name}</p>
                    <p className="grwm-checkout-product__pack">{item.pack}</p>
                    <button
                      type="button"
                      className="grwm-checkout-remove"
                      onClick={() => setProductQuantity(item.name, 0)}
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="grwm-checkout-price">
                  <span>${item.price.toFixed(2)}</span>
                  <span className="grwm-checkout-compare">${item.compareAt.toFixed(2)}</span>
                </div>

                <div className="grwm-checkout-qty">
                  <input
                    type="number"
                    min="1"
                    max="99"
                    aria-label={`Quantity for ${item.name}`}
                    value={item.quantity}
                    onChange={(e) => setProductQuantity(item.name, e.target.value)}
                  />
                </div>

                <div className="grwm-checkout-price">
                  <span>${lineTotal.toFixed(2)}</span>
                  <span className="grwm-checkout-compare">${lineCompare.toFixed(2)}</span>
                </div>
              </div>
            );
          })
        )}

        <div className="grwm-checkout-bottom">
          <div className="grwm-checkout-upsell">
            <img className="grwm-checkout-upsell__img" src={STARTER_KIT.image} alt={STARTER_KIT.name} />
            <div className="grwm-checkout-upsell__body">
              <p className="grwm-checkout-upsell__title">{STARTER_KIT.name}</p>
              <div className="grwm-checkout-upsell__prices">
                <span>${STARTER_KIT.price.toFixed(2)}</span>
                <span className="grwm-checkout-compare">${STARTER_KIT.compareAt}</span>
              </div>
              <span className="grwm-checkout-upsell__badge">46% OFF LIMITED TIME OFFER</span>
              <button type="button" className="grwm-checkout-upsell__btn" onClick={handleUpgrade}>
                UPGRADE
              </button>
            </div>
          </div>

          <div className="grwm-checkout-summary">
            <div className="grwm-checkout-summary__line">
              <span>Shipping</span>
              <span>FREE</span>
            </div>
            <div className="grwm-checkout-summary__line grwm-checkout-summary__line--total">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
          </div>

          <div className="grwm-checkout-actions">
            <button type="button" className="grwm-checkout-update" onClick={handleUpdateCart}>
              UPDATE CART
            </button>
            <button
              type="button"
              className="grwm-checkout-submit"
              disabled={groupedItems.length === 0}
              onClick={() => setOrderPlaced(true)}
            >
              CHECKOUT
            </button>
          </div>
        </div>

        {cartUpdatedMsg && (
          <div className="grwm-checkout-notice" role="status">
            Your GRWM cart has been updated.
          </div>
        )}

        {orderPlaced && (
          <div className="grwm-checkout-notice" role="status">
            <strong>Order confirmed!</strong> Thank you for choosing GRWM. Your freshly roasted coffee order (
            <strong>${subtotal.toFixed(2)}</strong>) is being prepared and your confirmation email is on the way.
          </div>
        )}
      </div>
    </section>
  );
}
