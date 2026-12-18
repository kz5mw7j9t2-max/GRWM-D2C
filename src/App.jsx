import React, { useState } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductDetail from './components/ProductDetail';
import InfiniteBanner from './components/InfiniteBanner';
import CalloutCard from './components/CalloutCard';
import CoffeeBenefits from './components/CoffeeBenefits';
import Testimonials from './components/Testimonials';
import JournalSection from './components/JournalSection';
import { JournalArticlePage, JournalIndexPage } from './components/JournalArticlePage';
import { JOURNAL_POSTS } from './data/journalPosts';
import WhoWeAre from './components/WhoWeAre';
import OurStoryPage from './components/OurStoryPage';
import BrandAmbassadorPage from './components/BrandAmbassadorPage';
import OrderTrackingPage from './components/OrderTrackingPage';
import ManageSubscriptionPage from './components/ManageSubscriptionPage';
import CheckoutPage from './components/CheckoutPage';
import PolicyPage from './components/PolicyPage';
import { POLICY_PAGES } from './data/policyPages';
import FaqSection from './components/FaqSection';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('grwm_cart_items');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const isProductPage = currentPath === '/products/organic-coffee';
  const isOurStoryPage = currentPath === '/pages/our-story' || currentPath === '/our-story';
  const isBrandAmbassadorPage =
    currentPath === '/pages/brand-ambassador' ||
    currentPath === '/pages/brandambassdor' ||
    currentPath === '/brand-ambassador';
  const isOrderTrackingPage =
    currentPath === '/pages/order-tracking' || currentPath === '/order-tracking';
  const isManageSubscriptionPage =
    currentPath === '/pages/manage-subscription' || currentPath === '/manage-subscription';
  const isCheckoutPage = currentPath === '/checkout' || currentPath === '/cart';
  const policyPage =
    POLICY_PAGES[currentPath] ||
    (currentPath === '/policies/terms-of-sale' ? POLICY_PAGES['/policies/terms-of-service'] : null);
  const journalPost = JOURNAL_POSTS[currentPath];
  const isJournalIndex = currentPath === '/journal';

  const updateCartItems = (nextItems) => {
    setCartItems(nextItems);
    try {
      localStorage.setItem('grwm_cart_items', JSON.stringify(nextItems));
    } catch {
      // ignore storage errors
    }
  };

  const addToCart = (product) => {
    updateCartItems([...cartItems, product]);
    setCartOpen(true);
  };

  return (
    <div className="ryze-page">
      <AnnouncementBar />
      <Header cartCount={cartItems.length} onOpenCart={() => setCartOpen(true)} />
      <main id="MainContent">
        {journalPost ? (
          <>
            <JournalArticlePage post={journalPost} />
            <NewsletterSection />
          </>
        ) : isJournalIndex ? (
          <>
            <JournalIndexPage />
            <NewsletterSection />
          </>
        ) : isOurStoryPage ? (
          <>
            <OurStoryPage />
            <NewsletterSection />
          </>
        ) : isBrandAmbassadorPage ? (
          <>
            <BrandAmbassadorPage />
            <NewsletterSection />
          </>
        ) : isOrderTrackingPage ? (
          <>
            <OrderTrackingPage />
            <NewsletterSection />
          </>
        ) : isManageSubscriptionPage ? (
          <>
            <ManageSubscriptionPage />
            <NewsletterSection />
          </>
        ) : isCheckoutPage ? (
          <>
            <CheckoutPage cartItems={cartItems} onUpdateCartItems={updateCartItems} />
            <NewsletterSection />
          </>
        ) : policyPage ? (
          <>
            <PolicyPage page={policyPage} currentPath={currentPath} />
            <NewsletterSection />
          </>
        ) : isProductPage ? (
          <>
            <ProductDetail onAddToCart={addToCart} />
            <InfiniteBanner />
            <CalloutCard onAddToCart={addToCart} />
            <CoffeeBenefits />
            <Testimonials />
            <JournalSection />
            <WhoWeAre />
            <FaqSection />
            <NewsletterSection />
          </>
        ) : (
          <>
            <Hero />
            <InfiniteBanner />
            <CalloutCard onAddToCart={addToCart} />
            <Testimonials />
            <JournalSection />
            <WhoWeAre />
            <FaqSection />
            <NewsletterSection />
          </>
        )}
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
                      <span style={{ color: '#5E7F69', fontWeight: 700 }}>${item.price ?? 24}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <a
              className="cta-button-with-guarantee"
              href="/checkout"
              onClick={() => setCartOpen(false)}
            >
              CHECKOUT
            </a>
          </aside>
        </div>
      )}
    </div>
  );
}
