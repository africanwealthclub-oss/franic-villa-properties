// Shared FAQ section — used on the homepage and the contact page.
// Content comes from the store (editable in /admin), so the client can
// change the questions and answers.
import type { FaqItem } from '../lib/data';

export default function FaqSection({
  items,
  eyebrow = 'QUESTIONS, ANSWERED',
  title = 'Good to know.',
}: {
  items: FaqItem[];
  eyebrow?: string;
  title?: string;
}) {
  if (!items.length) return null;
  return (
    <section className="section faq-section" aria-label="Frequently asked questions">
      <div className="section-top">
        <div>
          <p className="eyebrow">
            <span /> {eyebrow}
          </p>
          <h2>{title}</h2>
        </div>
        <p className="section-intro">
          Straight answers, no small print. Anything else — just ask us.
        </p>
      </div>
      <div className="faq-list">
        {items.map((item, i) => (
          <details key={i} className="faq-item">
            <summary>
              <span>{item.question}</span>
              <span className="faq-toggle" aria-hidden="true">
                +
              </span>
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
