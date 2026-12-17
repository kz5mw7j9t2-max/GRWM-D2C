import React, { useState } from 'react';
import './FaqSection.css';

const FAQS = [
  {
    q: 'How much caffeine is in the product?',
    a: 'A cup of our mushroom coffee medium roast contains about 50mg of caffeine, less than half the amount that’s in a regular cup of coffee. To sustain energy naturally without the jitters, we look to Cordyceps, not caffeine. A cup of mushroom coffee dark roast has 80-90mg of caffeine per serving which is comparable to a traditional cup of coffee. It delivers a bold coffee experience, with whole-body benefits.',
  },
  {
    q: 'Are there any additives or sweeteners?',
    a: 'Absolutely none.',
  },
  {
    q: 'Can you consume while pregnant or breastfeeding?',
    a: 'While it is perfectly safe to consume our product during pregnancy or while breastfeeding, we always recommend consulting with your physician before repeated use.',
  },
  {
    q: 'When is the best time to consume GRWM?',
    a: "We may be biased because we like to drink GRWM all day long. However, we recommend it first thing in the morning to support your energy, focus, and mood. It's the perfect way to start the day. It also works amazingly well as an afternoon pick-me-up. Not at all harsh like coffee, its calm energy takes you smoothly right into the evening hours.",
  },
  {
    q: 'Does mushroom coffee contain coffee?',
    a: 'Yes! Our shade-grown, organic arabica coffee is grown in Mexico. After carefully roasting and brewing the beans, our coffee is spray-dried into a pure instant powder before being added to our formula. It yields just 50mg of caffeine per cup of medium roast, and 80-90mg per cup of dark roast.',
  },
  {
    q: 'Where do you ship?',
    a: 'We currently ship domestically in the US only. We are working on expanding our shipping options as soon as possible to offer GRWM to mushroom coffee fans worldwide.',
  },
  {
    q: 'Where is it made?',
    a: 'Our company is based in Boston, MA, but our organic mushrooms are sustainably grown in California and Nevada. The other ingredients are sourced from the best suppliers in the country, being thoroughly tested for mycotoxins and heavy metals. We ship from our warehouse in Texas straight to your front door.',
  },
  {
    q: 'What are the differences between mushroom coffee and regular coffee?',
    a: 'Benefits. Benefits. Benefits. With less than half the amount of caffeine in normal coffee, mushroom coffee offers a plethora of health benefits like calmer, sharp focus, no jitters, sustained energy, immune support, gut health and a calm digestive tract. In addition, functional mushrooms offer whole-body benefits due to them being antioxidants, anti-virals, and anti-microbials.',
  },
  {
    q: 'Are functional mushrooms the same as magic mushrooms? Will they make me trip?',
    a: 'While we think the mushrooms in our blend are perfectly magical due to their health benefits, no, they are not psychedelic or magic mushrooms, and they will not make you trip. With over 10,000 species of mushrooms out there, medicinal (or functional) mushrooms are distinct from magic and have absolutely no psychedelic effects whatsoever.',
  },
  {
    q: 'Are you certified gluten-free? Vegan?',
    a: 'We are currently working on getting certified gluten free and vegan but we can absolutely assure you that all of our ingredients are gluten free and vegan.',
  },
  {
    q: 'Are you organic?',
    a: 'Our mushroom blend and our fiber blend are 100% organic.',
  },
  {
    q: 'How should I use it?',
    a: 'GRWM is a ready to drink beverage. Stir it into 4-6 oz. of hot water or use a mini-frother to make it extra foamy and frothy! Nut and non-dairy milks blend very nicely for an even creamier texture. Add natural sweeteners to taste.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="Unit203_FAQs" id="Unit203_FAQs">
      <div className="Unit203_FAQs-wrapper">
        <div className="info__block-container">
          <div className="info__block">
            <span className="info__block-title">GRWM FAQs</span>
            <div className="info__block-text-container">
              <h2 className="info__block-text">Frequently Asked</h2>
              <h2 className="info__block-sub_text">Questions</h2>
            </div>
          </div>
        </div>

        <ul className="Unit203_FAQs__items">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <li className={`Unit203_FAQs__item ${isOpen ? 'is-open' : ''}`} key={item.q}>
                <button
                  type="button"
                  className="Unit203_Accordion__trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <img
                    className="Unit203_Accordion__icon"
                    src={
                      isOpen
                        ? 'https://cdn.shopify.com/s/files/1/0247/8597/7449/files/minus-circle.svg'
                        : 'https://cdn.shopify.com/s/files/1/0247/8597/7449/files/plus-circle.svg'
                    }
                    alt=""
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="Unit203_Accordion__body">
                    <p>{item.a}</p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
