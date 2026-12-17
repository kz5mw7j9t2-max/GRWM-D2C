import React from 'react';
import './JournalSection.css';
import crampsArticleImage from '../../images/journal/coffee-and-cramps.webp';
import stomachArticleImage from '../../images/journal/coffee-and-stomach.webp';

const ARTICLES = [
  {
    title: 'Why Does Coffee Make My Cramps Worse?',
    description: 'What caffeine can do during your cycle—and how to make your cup feel better.',
    cta: 'Read the story',
    href: '/journal/coffee-and-period-cramps',
    image: crampsArticleImage,
    imagePosition: 'center 42%',
  },
  {
    title: 'Why Does Coffee Hurt My Stomach?',
    description: 'Why your morning cup can feel rough—and simple ways to make it gentler.',
    cta: 'Get the tips',
    href: '/journal/coffee-and-stomach-pain',
    image: stomachArticleImage,
    imagePosition: 'center 44%',
  },
];

export default function JournalSection() {
  return (
    <section className="journal-section" id="journal" aria-labelledby="journal-heading">
      <div className="journal-section__inner">
        <header className="journal-section__header">
          <p className="journal-section__eyebrow">The GRWM Edit</p>
          <h2 className="journal-section__title" id="journal-heading">
            Coffee, explained.
          </h2>
        </header>

        <div className="journal-section__grid">
          {ARTICLES.map((article) => (
            <article className="journal-card" key={article.title}>
              <a className="journal-card__link" href={article.href}>
                <img
                  className="journal-card__image"
                  src={article.image}
                  alt=""
                  style={{ objectPosition: article.imagePosition }}
                />
                <div className="journal-card__shade" aria-hidden="true" />
                <div className="journal-card__content">
                  <h3 className="journal-card__title">{article.title}</h3>
                  <p className="journal-card__description">{article.description}</p>
                  <span className="journal-card__cta">{article.cta}</span>
                </div>
              </a>
            </article>
          ))}
        </div>

        <a className="journal-section__all-link" href="/journal">
          <span>Explore all journal stories</span>
          <span className="journal-section__arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
