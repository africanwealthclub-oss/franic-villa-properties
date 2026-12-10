'use client';

import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import PropertyCard from '../components/PropertyCard';
import { useStore } from '../lib/store';
import { CATEGORY_COPY, type Category } from '../lib/data';

export default function CategoryPage({ category }: { category: Category }) {
  const [data] = useStore();
  const copy = CATEGORY_COPY[category];
  const items = data.properties.filter((p) => p.category === category);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader active={`/${category}`} />
      <main id="main">
        <section
          className="category-hero"
          style={{ backgroundImage: `url('${copy.image}')` }}
        >
          <div className="category-hero-shade" />
          <div className="category-hero-content">
            <p className="eyebrow light">
              <span /> {category.toUpperCase()}
            </p>
            <h1>{copy.title}</h1>
            <p>{copy.intro}</p>
            <div className="hero-actions">
              <a className="button button-pink" href="#listings">
                View {category} examples <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-ghost" href="/contact">
                Speak to our team <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
        <section className="section listings-section" id="listings">
          <div className="section-top">
            <div>
              <p className="eyebrow">
                <span /> {copy.subtitle.toUpperCase()}
              </p>
              <h2>{copy.title}</h2>
            </div>
            <p className="section-intro">
              {items.length} illustrative {items.length === 1 ? 'example' : 'examples'} in this
              category. Availability and property details are confirmed directly with our team.
            </p>
          </div>
          {items.length ? (
            <div className="property-grid">
              {items.map((item) => (
                <PropertyCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>No examples in this category yet.</p>
              <a className="text-link" href="/properties">
                Browse all properties <span aria-hidden="true">↗</span>
              </a>
            </div>
          )}
          <p className="disclaimer">
            These cards are illustrative category examples, not confirmed listings. Contact us for
            current availability and verified property details.
          </p>
        </section>
        <section className="contact-banner">
          <div>
            <p className="eyebrow light">
              <span /> WHEN YOU’RE READY
            </p>
            <h2>
              Your next property opportunity
              <br />
              starts with a conversation.
            </h2>
            <p>Tell us what you’re looking for. We’ll help you take the next step.</p>
          </div>
          <div className="contact-actions">
            <a className="button button-pink" href={data.site.phoneHref}>
              Call {data.site.phone} <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-ghost" href="/contact">
              Send an enquiry <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>
      </main>
      <SiteFooter site={data.site} />
    </>
  );
}
