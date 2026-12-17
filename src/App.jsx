import React, { useState } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Hero from './components/Hero';
import InfiniteBanner from './components/InfiniteBanner';
import CalloutCard from './components/CalloutCard';
import Testimonials from './components/Testimonials';
import JournalSection from './components/JournalSection';
import WhoWeAre from './components/WhoWeAre';
import FaqSection from './components/FaqSection';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((items) => [...items, product]);
    setCartOpen(true);
  };

  return (
    <div className="ryze-page">
      <AnnouncementBar />
      <Header cartCount={cartItems.length} onOpenCart={() => setCartOpen(true)} />
      <main id="MainContent">
        <Hero />
        <InfiniteBanner />
        <CalloutCard onAddToCart={addToCart} />
        <Testimonials />
        <JournalSection />
        <WhoWeAre />
        <FaqSection />
        <NewsletterSection />
      </main>
      <Footer />

      {cartOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.45)',
            zIndex: 100,
            display: 'flex',
            justifyContent: 'flex-end',
          }}
          onClick={() => setCartOpen(false)}
        >
          <aside
            style={{
              width: '380px',
              maxWidth: '92vw',
              height: '100%',
              background: '#FCFBF3',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '-8px 0 32px rgba(83,58,45,0.18)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2 style={{ margin: 0, fontSize: '22px', color: '#533A2D' }}>Your Cart</h2>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close cart"
                  style={{ background: 'none', border: 'none', fontSize: '20px', color: '#533A2D' }}
                >
                  ✕
                </button>
              </div>
              {cartItems.length === 0 ? (
                <p style={{ color: '#533A2D', fontSize: '16px' }}>Your cart is currently empty.</p>
              ) : (
                <div style={{ display: 'grid', gap: '16px' }}>
                  {cartItems.map((item, index) => (
                    <div
                      key={`${item.name}-${index}`}
                      style={{ display: 'grid', gridTemplateColumns: '72px 1fr auto', gap: '12px', alignItems: 'center' }}
                    >
                      <img src={item.image} alt="" style={{ width: '72px', height: '82px', objectFit: 'cover', borderRadius: '8px' }} />
                      <strong style={{ color: '#533A2D', lineHeight: 1.2 }}>GRWM {item.name}</strong>
                      <span style={{ color: '#5E7F69', fontWeight: 700 }}>$24</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <a
              className="cta-button-with-guarantee"
              href="https://www.ryzesuperfoods.com/products/mushroom-coffee"
              onClick={() => setCartOpen(false)}
            >
              SHOP GRWM COFFEE
            </a>
          </aside>
        </div>
      )}
    </div>
  );
}
