import React from 'react';
import './OurStoryPage.css';
import riseAndShineImage from '../../images/products/GRWM-Rise-and-Shine-Blend.png';
import allDayGlowImage from '../../images/products/GRWM-All-Day-Glow-Blend.png';
import goldenHourImage from '../../images/products/GRWM-Golden-Hour-Blend.png';
import founderImage from '../../images/founder.jpg';
import ambassadorImage from '../../images/ambassador.jpg';
import reviewAvatar1 from '../../images/reviews/review-avatar-1.jpg';
import reviewAvatar2 from '../../images/reviews/review-avatar-2.jpg';
import reviewAvatar3 from '../../images/reviews/review-avatar-3.jpg';

const CRAFT_PILLARS = [
  {
    title: 'Gentle on Your Stomach',
    description:
      'Specialty-grade beans, properly processed and roasted—none of the harsh acidity that causes reflux or that sour stomach ache after your morning cup.',
  },
  {
    title: 'Smooth Energy, No Crash',
    description:
      'No robusta fillers, no over-roasted bitterness—just clean arabica that gives you steady energy instead of a 2pm crash.',
  },
  {
    title: 'Less Jittery',
    description:
      'Quality sourcing means a smoother caffeine release—focused clarity without the shakes, palpitations, or afternoon anxiety.',
  },
  {
    title: 'Your Ritual, Without the Trade-Off',
    description:
      'You shouldn’t have to give up coffee to feel good. Low-acid, gut-friendly roasting means you keep the ritual, not the side effects.',
  },
];

const SIGNATURE_BLENDS = [
  {
    name: 'Rise & Shine Blend',
    tag: 'Morning Favorite',
    caffeine: '~80 mg caffeine',
    description: 'A bright, balanced specialty roast with a smooth finish and clean energy to start your day.',
    notes: 'Citrus • Toffee • Dark Chocolate',
    image: riseAndShineImage,
    tint: '#dceee5',
  },
  {
    name: 'All Day Glow Blend',
    tag: 'Everyday Smooth',
    caffeine: '~70 mg caffeine',
    description: 'An easy-drinking, low-acid cup crafted for steady focus and a balanced everyday ritual.',
    notes: 'Caramel • Almond • Milk Chocolate',
    image: allDayGlowImage,
    tint: '#f5dce3',
  },
  {
    name: 'Golden Hour Blend',
    tag: 'Mellow & Cozy',
    caffeine: '~60 mg caffeine',
    description: 'A cozy, full-bodied roast with a mellow finish—made for unhurried mornings and golden afternoons.',
    notes: 'Honey • Hazelnut • Cocoa',
    image: goldenHourImage,
    tint: '#e8def1',
  },
];

const PRESS_QUOTES = [
  {
    outlet: 'Forbes',
    quote: '“A specialty coffee brand rethinking the morning ritual with low-acid, gut-friendly arabica roasts.”',
  },
  {
    outlet: 'Business Insider',
    quote: '“GRWM proves that steady morning energy can come without jitters, reflux, or a 2pm crash.”',
  },
  {
    outlet: 'Bon Appétit',
    quote: '“Rich, smooth, and remarkably easy on the stomach—without sacrificing true specialty flavor.”',
  },
  {
    outlet: 'Vogue',
    quote: '“For anyone seeking a calmer, cleaner daily coffee ritual, GRWM delivers in every cup.”',
  },
];

const COMMUNITY_MEMBERS = [
  { name: 'Milo', ritual: 'Iced Rise & Shine', image: reviewAvatar1 },
  { name: 'Kels', ritual: 'All Day Glow Pour-Over', image: reviewAvatar2 },
  { name: 'Maya', ritual: 'Golden Hour Latte', image: reviewAvatar3 },
  { name: 'Nina', ritual: 'Morning Espresso', image: ambassadorImage },
];

export default function OurStoryPage() {
  return (
    <div className="grwm-story-page">
      {/* 1. Mission Hero */}
      <section className="grwm-story-hero">
        <div className="grwm-story-container">
          <span className="grwm-story-pill">Our Story</span>
          <h1 className="grwm-story-hero__title">
            We&apos;re on a Mission to Help You Feel Better, One Cup at a Time.
          </h1>
          <p className="grwm-story-hero__subtitle">
            Specialty-grade, low-acid arabica coffee crafted for smooth energy, gentle digestion, and a daily ritual
            without the trade-off.
          </p>
          <div className="cta-button-container">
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

      {/* 2. Origin Story */}
      <section className="grwm-story-section">
        <div className="grwm-story-container grwm-story-split">
          <div className="grwm-story-split__text">
            <span className="grwm-story-eyebrow">It All Started With</span>
            <h2 className="grwm-story-heading">
              A Simple Wish to Feel a <span>Little Better Every Day</span>
            </h2>
            <p className="grwm-story-copy">
              I wasn&apos;t trying to reinvent coffee. I just loved the warmth and comfort of my morning cup—even though
              other coffee brands were making my face puffy and giving me anxiety, cramps, and stomach aches.
            </p>
            <p className="grwm-story-copy">
              There had to be a better way. So I focused on what actually makes coffee feel good: premium,
              ethically sourced arabica beans, freshly roasted within the week they ship so every cup is smooth,
              low-acid, and easy on the stomach.
            </p>
          </div>
          <div className="grwm-story-split__media">
            <div className="grwm-story-media-frame">
              <img src={riseAndShineImage} alt="GRWM Rise & Shine specialty coffee bag" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Craft & Pillars */}
      <section className="grwm-story-section grwm-story-section--tinted">
        <div className="grwm-story-container">
          <div className="info__block-container grwm-story-header-center">
            <div className="info__block">
              <span className="info__block-title">Our Craft</span>
              <div className="info__block-text-container">
                <h2 className="info__block-text">The Roast That</h2>
                <h2 className="info__block-sub_text">Changed Everything</h2>
              </div>
            </div>
            <span className="info__block-description">
              Every batch is ethically sourced and freshly roasted within the week it ships, so you get steady clarity
              and rich flavor without upsetting your stomach.
            </span>
          </div>

          <div className="grwm-story-pillars">
            {CRAFT_PILLARS.map((pillar) => (
              <div className="grwm-story-pillar-card" key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Movement (with review-avatar-1.jpg) */}
      <section className="grwm-story-section">
        <div className="grwm-story-container grwm-story-split grwm-story-split--reverse">
          <div className="grwm-story-split__text">
            <span className="grwm-story-eyebrow">The Movement</span>
            <h2 className="grwm-story-heading">
              What Started with Coffee <span>Became a Movement</span>
            </h2>
            <p className="grwm-story-copy">
              As women shared how GRWM was transforming their mornings—less puffiness, fewer cramps, calmer energy, and
              no stomach aches—they started asking for roasts tailored to every part of their day.
            </p>
            <p className="grwm-story-copy">
              So I listened. We crafted Rise &amp; Shine for crisp mornings, All Day Glow for smooth afternoon
              momentum, and Golden Hour for slower, gentler moments. We also donate 10% of our profits to women&apos;s
              health and help organizations.
            </p>
          </div>
          <div className="grwm-story-split__media">
            <div className="grwm-story-photo-frame">
              <img src={reviewAvatar1} alt="GRWM coffee community member enjoying their daily ritual" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Signature Blends */}
      <section className="grwm-story-section grwm-story-section--tinted">
        <div className="grwm-story-container">
          <div className="info__block-container grwm-story-header-center">
            <div className="info__block">
              <span className="info__block-title">Our Specialty Lineup</span>
              <div className="info__block-text-container">
                <h2 className="info__block-text">Crafted for</h2>
                <h2 className="info__block-sub_text">Every Ritual</h2>
              </div>
            </div>
            <span className="info__block-description">
              100% ethically sourced, specialty-grade arabica—freshly roasted within the week it ships for peak
              smoothness.
            </span>
          </div>

          <div className="grwm-story-blends-grid">
            {SIGNATURE_BLENDS.map((blend) => (
              <div className="grwm-story-blend-card" key={blend.name}>
                <div className="grwm-story-blend-card__img" style={{ backgroundColor: blend.tint }}>
                  <img src={blend.image} alt={blend.name} loading="lazy" />
                </div>
                <div className="grwm-story-blend-card__body">
                  <div className="grwm-story-blend-card__meta">
                    <span className="grwm-story-blend-tag">{blend.tag}</span>
                    <span className="grwm-story-blend-caffeine">{blend.caffeine}</span>
                  </div>
                  <h3>{blend.name}</h3>
                  <p>{blend.description}</p>
                  <span className="grwm-story-blend-notes">{blend.notes}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Founder's Note */}
      <section className="grwm-story-section">
        <div className="grwm-story-container">
          <div className="grwm-story-founders-card">
            <div className="grwm-story-founders-card__image">
              <img src={founderImage} alt="Lily Archibald, founder of GRWM" />
            </div>
            <div className="grwm-story-founders-card__content">
              <span className="grwm-story-eyebrow">Founder&apos;s Note</span>
              <h2 className="grwm-story-heading">
                A Note From <span>Our Founder</span>
              </h2>
              <p className="grwm-story-copy">
                Hi, I&apos;m Lily Archibald, and I&apos;m so happy you&apos;re here. I started GRWM because I wanted a
                morning cup that didn&apos;t leave my face puffy or trigger anxiety, cramps, and stomach aches.
              </p>
              <p className="grwm-story-copy">
                Thank you for making our freshly roasted coffee part of your daily routine, and for helping us support
                women&apos;s health and help organizations with 10% of our profits along the way. Keep sipping, keep
                making it your own—I&apos;m cheering you on.
              </p>
              <p className="grwm-story-signature">Lily Archibald</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Press & Community */}
      <section className="grwm-story-section grwm-story-section--tinted">
        <div className="grwm-story-container">
          <div className="grwm-story-press-grid">
            {PRESS_QUOTES.map((item) => (
              <div className="grwm-story-press-card" key={item.outlet}>
                <span className="grwm-story-press-outlet">{item.outlet}</span>
                <p>{item.quote}</p>
              </div>
            ))}
          </div>

          <div className="info__block-container grwm-story-header-center grwm-story-community-header">
            <div className="info__block">
              <span className="info__block-title">Our Community</span>
              <div className="info__block-text-container">
                <h2 className="info__block-text">Come Sip</h2>
                <h2 className="info__block-sub_text">With Us</h2>
              </div>
            </div>
            <span className="info__block-description">
              Every day, coffee lovers share how they GRWM—their morning pours, their favorite blends, and the little
              moments that start the day right.
            </span>
          </div>

          <div className="grwm-story-community-grid">
            {COMMUNITY_MEMBERS.map((member) => (
              <div className="grwm-story-community-card" key={member.name}>
                <img src={member.image} alt={`${member.name} enjoying ${member.ritual}`} loading="lazy" />
                <div className="grwm-story-community-card__overlay">
                  <strong>{member.name}</strong>
                  <span>{member.ritual}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grwm-story-bottom-cta">
            <div className="cta-button-container">
              <a className="cta-button-with-guarantee" href="/products/organic-coffee#product">
                SHOP GRWM COFFEE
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
        </div>
      </section>
    </div>
  );
}
