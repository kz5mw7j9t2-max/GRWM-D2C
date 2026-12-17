import React, { useState, useRef, useEffect } from 'react';
import './Header.css';
import grwmLogo from '../../images/grwm-logo.png';

const SHOP_DROPDOWN_ITEMS = [
  {
    badge: 'BESTSELLER',
    title: 'GRWM Ritual Set',
    subtitle: '70 Servings',
    href: 'https://www.ryzesuperfoods.com/products/mushroom-coffee#ritualset2',
    img: 'https://www.ryzesuperfoods.com/cdn/shop/files/Medium_Roast_Ritual_Default.webp?v=1783369576&width=320',
  },
  {
    badge: null,
    title: 'Mushroom Coffee',
    subtitle: '30 Servings',
    href: 'https://www.ryzesuperfoods.com/products/mushroom-coffee#top',
    img: 'https://www.ryzesuperfoods.com/cdn/shop/files/Coffee_30_Servings_Bag.webp?v=1779915375&width=320',
  },
  {
    badge: null,
    title: 'GRWM Starter Kit',
    subtitle: '60 Servings',
    href: 'https://www.ryzesuperfoods.com/products/mushroom-coffee#starterkit2',
    img: 'https://www.ryzesuperfoods.com/cdn/shop/files/English.Christmas.sale.website.double-ryze-mushroom-coffee_compressed.webp?v=1796408396&width=320',
  },
];

export default function Header({ cartCount = 0, onOpenCart }) {
  const [tryNowOpen, setTryNowOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setTryNowOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="ryze-header">
      <div className="ryze-header__inner">
        {/* Mobile Hamburger */}
        <button
          type="button"
          className="ryze-header__mobile-toggle"
          aria-label="Open menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#533a2d" strokeWidth="2" strokeLinecap="round">
            {mobileMenuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>

        {/* Left Nav (Desktop) */}
        <nav className="ryze-header__nav" aria-label="Main navigation">
          <div className="ryze-header__dropdown-wrap" ref={dropdownRef}>
            <button
              type="button"
              className="ryze-header__nav-link ryze-header__dropdown-trigger"
              aria-expanded={tryNowOpen}
              onClick={() => setTryNowOpen((prev) => !prev)}
            >
              <span>Try Now</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                className={`ryze-header__caret ${tryNowOpen ? 'is-open' : ''}`}
              >
                <path d="M2.5 4.5L6 8L9.5 4.5" stroke="#533A2D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {tryNowOpen && (
              <div className="ryze-header__megamenu">
                <div className="ryze-header__megamenu-header">
                  <span>Shop Our Bestseller!</span>
                </div>
                <div className="ryze-header__megamenu-grid">
                  {SHOP_DROPDOWN_ITEMS.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      className="ryze-header__megamenu-card"
                      onClick={() => setTryNowOpen(false)}
                    >
                      {item.badge && <span className="ryze-header__megamenu-badge">{item.badge}</span>}
                      <img src={item.img} alt={item.title} className="ryze-header__megamenu-img" />
                      <div className="ryze-header__megamenu-info">
                        <strong>{item.title}</strong>
                        <span>{item.subtitle}</span>
                        <span className="ryze-header__megamenu-view">View →</span>
                      </div>
                    </a>
                  ))}
                </div>
                <div className="ryze-header__megamenu-footer">
                  <a href="https://www.ryzesuperfoods.com/pages/shop-all">Shop on Demand</a>
                  <a href="https://www.ryzesuperfoods.com/pages/gifts-bundles">Gift Sets</a>
                </div>
              </div>
            )}
          </div>

          <a href="#who-we-are" className="ryze-header__nav-link">
            Our Story
          </a>
          <a href="https://www.ryzesuperfoods.com/pages/recipe-lp" className="ryze-header__nav-link">
            Recipes
          </a>
        </nav>

        {/* Center Logo */}
        <a href="#top" className="ryze-header__logo-link" aria-label="GRWM logo">
          <img
            className="ryze-header__logo"
            src={grwmLogo}
            alt="GRWM"
          />
        </a>

        {/* Right Actions */}
        <div className="ryze-header__actions">
          <a
            href="https://www.ryzesuperfoods.com/tools/recurring/get-subscription-access"
            className="ryze-header__nav-link ryze-header__manage-link"
          >
            Manage Subscription
          </a>

          <button
            type="button"
            className="ryze-header__icon-btn"
            aria-label="Search"
            onClick={() => setSearchOpen((prev) => !prev)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#533a2d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          <a
            href="https://www.ryzesuperfoods.com/account"
            className="ryze-header__icon-btn ryze-header__account-btn"
            aria-label="Account"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#533a2d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </a>

          <button
            type="button"
            className="ryze-header__icon-btn ryze-header__cart-btn"
            aria-label="Cart"
            onClick={onOpenCart}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#533a2d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {cartCount > 0 && <span className="ryze-header__cart-count">{cartCount}</span>}
          </button>
        </div>
      </div>

      {/* Search Bar Overlay */}
      {searchOpen && (
        <div className="ryze-header__search-bar">
          <form
            className="ryze-header__search-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim()) {
                window.open(`https://www.ryzesuperfoods.com/search?q=${encodeURIComponent(searchQuery)}`, '_blank');
              }
            }}
          >
            <input
              type="search"
              placeholder="Search GRWM Mushroom Coffee, Matcha, Creamer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            <button type="submit">Search</button>
            <button type="button" className="ryze-header__search-close" onClick={() => setSearchOpen(false)} aria-label="Close search">
              ✕
            </button>
          </form>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="ryze-header__mobile-drawer">
          <a href="https://www.ryzesuperfoods.com/products/mushroom-coffee" onClick={() => setMobileMenuOpen(false)}>
            Try Now
          </a>
          <a href="https://www.ryzesuperfoods.com/pages/shop-all" onClick={() => setMobileMenuOpen(false)}>
            Shop on Demand
          </a>
          <a href="https://www.ryzesuperfoods.com/pages/gifts-bundles" onClick={() => setMobileMenuOpen(false)}>
            Gift Sets
          </a>
          <a href="#who-we-are" onClick={() => setMobileMenuOpen(false)}>
            Our Story
          </a>
          <a href="https://www.ryzesuperfoods.com/pages/recipe-lp" onClick={() => setMobileMenuOpen(false)}>
            Recipes
          </a>
          <a href="https://www.ryzesuperfoods.com/tools/recurring/get-subscription-access" onClick={() => setMobileMenuOpen(false)}>
            Manage Subscription
          </a>
          <a href="https://ryzesuperfoods.com/help" onClick={() => setMobileMenuOpen(false)}>
            Contact Us
          </a>
        </div>
      )}
    </header>
  );
}
