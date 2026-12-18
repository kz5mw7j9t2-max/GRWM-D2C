import React from 'react';
import './PolicyPage.css';

const POLICY_NAV = [
  { label: 'Privacy Policy', href: '/policies/privacy-policy' },
  { label: 'Terms of Sale', href: '/policies/terms-of-service' },
  { label: 'Refund Policy', href: '/policies/refund-policy' },
  { label: 'Accessibility', href: '/pages/accessibility' },
];

export default function PolicyPage({ page, currentPath }) {
  if (!page) return null;

  return (
    <article className="grwm-policy-page">
      <header className="grwm-policy-hero">
        <div className="grwm-policy-container">
          <span className="grwm-policy-eyebrow">{page.eyebrow}</span>
          <h1 className="grwm-policy-title">{page.title}</h1>
          <p className="grwm-policy-meta">{page.meta}</p>
          <p className="grwm-policy-intro">{page.intro}</p>
        </div>
      </header>

      <div className="grwm-policy-container grwm-policy-body">
        <nav className="grwm-policy-tabs" aria-label="Policy pages">
          {POLICY_NAV.map((item) => {
            const isActive = currentPath === item.href || (item.href === '/policies/terms-of-service' && currentPath === '/policies/terms-of-sale');
            return (
              <a
                key={item.href}
                href={item.href}
                className={`grwm-policy-tab ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="grwm-policy-sections">
          {page.sections.map((section) => (
            <section className="grwm-policy-card" key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul>
                  {section.bullets.map((bullet, index) => (
                    <li key={index}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="grwm-policy-footer-cta">
          <a className="cta-button-with-guarantee" href="/products/organic-coffee#product">
            SHOP GRWM SPECIALTY COFFEE
          </a>
        </div>
      </div>
    </article>
  );
}
