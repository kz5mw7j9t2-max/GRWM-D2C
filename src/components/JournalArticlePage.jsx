import React, { useEffect } from 'react';
import { JOURNAL_POST_LIST } from '../data/journalPosts';
import './JournalArticlePage.css';

export function JournalArticlePage({ post }) {
  const otherPost = JOURNAL_POST_LIST.find((item) => item.slug !== post.slug);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = post.seoTitle;

    let metaDesc = document.querySelector('meta[name="description"]');
    let createdMeta = false;
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
      createdMeta = true;
    }
    metaDesc.setAttribute('content', post.metaDescription);

    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.textContent = JSON.stringify([
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.metaDescription,
        datePublished: post.publishedIso,
        author: {
          '@type': 'Organization',
          name: post.author,
        },
        publisher: {
          '@type': 'Organization',
          name: 'GRWM Coffee',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: post.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ]);
    document.head.appendChild(schemaScript);

    window.scrollTo(0, 0);

    return () => {
      document.title = prevTitle;
      if (createdMeta) {
        metaDesc.remove();
      } else if (metaDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
      schemaScript.remove();
    };
  }, [post]);

  return (
    <article className="journal-article">
      <div className="journal-article__container">
        <nav className="journal-article__breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/journal">The GRWM Edit</a>
          <span aria-hidden="true">/</span>
          <span>{post.category}</span>
        </nav>

        <header className="journal-article__header">
          <span className="journal-article__eyebrow">{post.category}</span>
          <h1 className="journal-article__title">{post.title}</h1>
          <p className="journal-article__subtitle">{post.subtitle}</p>
          <div className="journal-article__meta">
            <span>{post.author}</span>
            <span aria-hidden="true">•</span>
            <span>{post.publishedDate}</span>
            <span aria-hidden="true">•</span>
            <span>{post.readTime}</span>
          </div>
        </header>

        <div className="journal-article__hero-media">
          <img src={post.image} alt={post.imageAlt} />
        </div>

        <section className="journal-article__tldr" aria-label={post.quickAnswer.heading}>
          <p className="journal-article__tldr-label">{post.quickAnswer.heading}</p>
          <p className="journal-article__tldr-body">{post.quickAnswer.body}</p>
        </section>

        <div className="journal-article__intro">
          {post.intro.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <section className="journal-article__reasons" aria-label="Key reasons">
          {post.reasons.map((reason) => (
            <div className="journal-article__reason-card" key={reason.number}>
              <span className="journal-article__reason-num">{reason.number}</span>
              <div>
                <h2 className="journal-article__reason-title">{reason.title}</h2>
                <p className="journal-article__reason-body">{reason.body}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="journal-article__roastify" aria-labelledby="roastify-diff-heading">
          <span className="journal-article__roastify-eyebrow">{post.roastifySection.eyebrow}</span>
          <h2 className="journal-article__roastify-title" id="roastify-diff-heading">
            {post.roastifySection.title}
          </h2>
          <p className="journal-article__roastify-lead">{post.roastifySection.lead}</p>
          <div className="journal-article__roastify-grid">
            {post.roastifySection.points.map((point) => (
              <div className="journal-article__roastify-card" key={point.heading}>
                <h3>{point.heading}</h3>
                <p>{point.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="journal-article__tips" aria-labelledby="tips-heading">
          <h2 id="tips-heading">Simple Habits for a Gentler Morning Cup</h2>
          <ul>
            {post.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>

        <section className="journal-article__faq" aria-labelledby="article-faq-heading">
          <h2 id="article-faq-heading">Frequently Asked Questions</h2>
          <div className="journal-article__faq-list">
            {post.faqs.map((faq) => (
              <div className="journal-article__faq-item" key={faq.q}>
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="journal-article__cta-box" aria-label="Recommended GRWM blend">
          <div>
            <span className="journal-article__cta-badge">Roastify Specialty Arabica • {post.recommendedBlend.caffeine}</span>
            <h2>Try {post.recommendedBlend.name}</h2>
            <p>{post.recommendedBlend.note}</p>
          </div>
          <a className="journal-article__cta-btn" href={post.recommendedBlend.href}>
            Shop GRWM Coffee →
          </a>
        </section>

        {otherPost && (
          <section className="journal-article__next" aria-label="Read next">
            <p className="journal-article__next-label">Up next in The GRWM Edit</p>
            <a className="journal-article__next-card" href={otherPost.slug}>
              <img src={otherPost.image} alt={otherPost.imageAlt} />
              <div>
                <span>{otherPost.category}</span>
                <h3>{otherPost.title}</h3>
                <p>{otherPost.subtitle}</p>
                <strong>Read article →</strong>
              </div>
            </a>
          </section>
        )}
      </div>
    </article>
  );
}

export function JournalIndexPage() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'The GRWM Edit | Coffee, Wellness & Gut-Friendly Rituals';
    window.scrollTo(0, 0);
    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <section className="journal-index">
      <div className="journal-index__container">
        <header className="journal-index__header">
          <p className="journal-index__eyebrow">The GRWM Edit</p>
          <h1>Coffee, explained.</h1>
          <p>
            Evidence-backed guides on caffeine, cycle comfort, digestion, and why specialty-grade Roastify coffee makes
            your morning ritual feel better.
          </p>
        </header>

        <div className="journal-index__grid">
          {JOURNAL_POST_LIST.map((post) => (
            <a className="journal-index__card" href={post.slug} key={post.slug}>
              <div className="journal-index__card-media">
                <img src={post.image} alt={post.imageAlt} />
              </div>
              <div className="journal-index__card-body">
                <span className="journal-index__card-cat">
                  {post.category} • {post.readTime}
                </span>
                <h2>{post.title}</h2>
                <p>{post.subtitle}</p>
                <strong>Read the full guide →</strong>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
