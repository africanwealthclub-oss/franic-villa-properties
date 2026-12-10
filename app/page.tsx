'use client';

import { FormEvent, useState } from 'react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import PropertyCard from '../components/PropertyCard';
import FaqSection from '../components/FaqSection';
import ProcessSteps from '../components/ProcessSteps';
import { useStore } from '../lib/store';
import { CATEGORY_COPY, type Category } from '../lib/data';

const categorySections = (Object.keys(CATEGORY_COPY) as Category[]).map(
  (id, i) => ({
    id,
    number: `0${i + 1}`,
    title: CATEGORY_COPY[id].title,
    subtitle: CATEGORY_COPY[id].subtitle,
    image: CATEGORY_COPY[id].image,
  }),
);

function excerpt(text: string, len = 160) {
  const flat = text.replace(/\s+/g, ' ').trim();
  return flat.length > len ? flat.slice(0, len).trimEnd() + '…' : flat;
}

function fmtDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

export default function HomePage() {
  const [data] = useStore();
  const [filters, setFilters] = useState({ category: 'all', location: 'all', purpose: 'all' });
  const [submitted, setSubmitted] = useState(false);
  const site = data.site;

  const shown = data.properties.filter(
    (item) =>
      (filters.category === 'all' || item.category === filters.category) &&
      (filters.location === 'all' || item.location === filters.location || item.location === 'all') &&
      (filters.purpose === 'all' || item.purpose === filters.purpose),
  );

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    document.querySelector('#properties')?.scrollIntoView({ behavior: 'smooth' });
  }

  function resetSearch() {
    setFilters({ category: 'all', location: 'all', purpose: 'all' });
    setSubmitted(false);
  }

  // Last word of the headline renders in the italic accent, as in the original design.
  const headlineWords = site.heroHeadline.split(' ');
  const headlineHead = headlineWords.slice(0, -1).join(' ');
  const headlineTail = headlineWords[headlineWords.length - 1];

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader active="/" />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-image" role="img" aria-label="Contemporary home framed by a landscaped garden" />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow light">
              <span /> FRANIC VILLA PROPERTIES
            </p>
            <h1 id="hero-title">
              {headlineHead} <em>{headlineTail}</em>
            </h1>
            <p className="hero-copy">{site.heroCopy}</p>
            <div className="hero-actions">
              <a className="button button-pink" href="/properties">
                Explore properties <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-ghost" href="/contact">
                Speak to our team <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          <div className="hero-note">
            <span>{site.tagline.toUpperCase()}</span>
            <span>Kenya · {site.location}</span>
          </div>
        </section>
        <section className="search-section" aria-label="Find a property">
          <form className="search-panel" onSubmit={submitSearch}>
            <label className="search-field">
              <span>I’m looking for</span>
              <select
                aria-label="Property category"
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              >
                <option value="all">Any property type</option>
                {data.categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="search-field">
              <span>Location</span>
              <select
                aria-label="Property location"
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              >
                <option value="all">Any location</option>
                <option value="redhill">Redhill, Kiambu</option>
                <option value="kiambu">Kiambu</option>
                <option value="nairobi">Nairobi</option>
              </select>
            </label>
            <label className="search-field">
              <span>Purpose</span>
              <select
                aria-label="Property purpose"
                value={filters.purpose}
                onChange={(e) => setFilters({ ...filters, purpose: e.target.value })}
              >
                <option value="all">Any purpose</option>
                <option value="buy">Buying</option>
                <option value="invest">Investing</option>
              </select>
            </label>
            <button className="search-button" type="submit">
              <span aria-hidden="true">⌕</span> Find a property
            </button>
          </form>
          <p className="search-hint" aria-live="polite">
            {submitted
              ? `${shown.length} illustrative ${shown.length === 1 ? 'property' : 'properties'} match. Examples only, not confirmed listings.`
              : 'Choose what matters to you. We’ll help you explore what’s available.'}
          </p>
        </section>
        <section className="section properties-section" id="properties">
          <div className="section-top">
            <div>
              <p className="eyebrow">
                <span /> A PLACE TO BEGIN
              </p>
              <h2>Explore possibilities.</h2>
            </div>
            <p className="section-intro">
              A considered starting point for your next move. Availability and property details are
              confirmed directly with our team.
            </p>
          </div>
          {shown.length ? (
            <div className="property-grid">
              {shown.map((item) => (
                <PropertyCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>No examples match those filters.</p>
              <button type="button" className="text-link" onClick={resetSearch}>
                Clear filters <span aria-hidden="true">↗</span>
              </button>
            </div>
          )}
          <p className="disclaimer">
            These cards are illustrative category examples, not confirmed listings. Contact us for
            current availability and verified property details.
          </p>
        </section>
        <section className="categories" aria-label="Property categories">
          {categorySections.map((item) => (
            <a
              key={item.id}
              className={`category-card category-${item.id}`}
              id={item.id}
              href={`/${item.id}`}
              style={{ backgroundImage: `url('${item.image}')` }}
            >
              <span className="category-index">
                {item.number} / {item.id.toUpperCase()}
              </span>
              <span className="category-bottom">
                <span>
                  <strong>{item.title}</strong>
                  <small>{item.subtitle}</small>
                </span>
                <span className="circle-arrow" aria-hidden="true">
                  ↗
                </span>
              </span>
            </a>
          ))}
        </section>
        <section className="editorial section" id="approach">
          <div className="editorial-image">
            <img
              src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=82"
              alt="Sunlit contemporary interior with natural materials"
              loading="lazy"
            />
            <span className="image-caption">A considered approach to finding your place.</span>
          </div>
          <div className="editorial-copy">
            <p className="eyebrow">
              <span /> THE FRANIC VILLA APPROACH
            </p>
            <h2>Good decisions start with the right conversation.</h2>
            <p>
              Property is personal. We help individuals, families, businesses and investors explore
              opportunities with clear communication and a focus on what matters to them.
            </p>
            <p>
              From the first conversation to your next step, our aim is to make property discovery
              feel more informed, more considered and more human.
            </p>
            <a className="text-link" href="/about">
              Get to know us <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
        <section className="location-band">
          <div className="location-photo" role="img" aria-label="Green landscape and open countryside" />
          <div className="location-copy">
            <p className="eyebrow light">
              <span /> A PLACE TO DISCOVER
            </p>
            <h2>
              Get to know
              <br />
              <em>{site.location}.</em>
            </h2>
            <p>
              A familiar place to begin exploring the possibilities. Speak with our team about
              opportunities and locations that suit your plans.
            </p>
            <a className="button button-light" href="/contact">
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
            <small>Location reference only; no specific development or property is implied.</small>
          </div>
          <div className="location-mark" aria-hidden="true">
            01
          </div>
        </section>
        <section className="investment-callout" id="investment-feature">
          <div className="investment-number" aria-hidden="true">
            F/V
          </div>
          <div>
            <p className="eyebrow">
              <span /> FOR THE LONG VIEW
            </p>
            <h2>
              More than a property.
              <br />
              <em>An opportunity.</em>
            </h2>
          </div>
          <div className="investment-aside">
            <p>
              Every property journey has its own purpose. Let’s explore options with your
              priorities and plans in mind—without promises, pressure or one-size-fits-all answers.
            </p>
            <a className="text-link" href="/investment">
              Explore investment opportunities <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
        <ProcessSteps />
        <section className="section why-section" aria-label="Why Franic Villa">
          <div className="section-top">
            <div>
              <p className="eyebrow">
                <span /> WHY FRANIC VILLA
              </p>
              <h2>Property, with purpose.</h2>
            </div>
            <p className="section-intro">
              What you can expect when you talk to us — whether you are buying, letting a business
              grow, or thinking about the long view.
            </p>
          </div>
          <div className="why-grid">
            {data.site.whyPoints.map((point) => (
              <article key={point.title} className="why-card">
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </article>
            ))}
          </div>
        </section>
        <FaqSection items={data.site.faqs} />
        {data.testimonials.length > 0 && (
          <section className="section testimonials-section" aria-label="What clients say">
            <div className="section-top">
              <div>
                <p className="eyebrow">
                  <span /> IN THEIR WORDS
                </p>
                <h2>What clients say.</h2>
              </div>
              <p className="section-intro">
                Words from people we have helped find their place.
              </p>
            </div>
            <div className="testimonials-grid">
              {data.testimonials.map((t) => (
                <figure key={t.id} className="testimonial-card">
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption>
                    <strong>{t.name}</strong>
                    <span>{t.area}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
        {data.posts.length > 0 && (
          <section className="section blog-section" aria-label="Latest from the blog">
            <div className="section-top">
              <div>
                <p className="eyebrow">
                  <span /> FROM THE BLOG
                </p>
                <h2>Latest from the blog.</h2>
              </div>
              <p className="section-intro">
                Notes from the team — homes, business spaces and investing with purpose.
              </p>
            </div>
            <div className="blog-grid">
              {[...data.posts]
                .sort((a, b) => b.date.localeCompare(a.date))
                .slice(0, 3)
                .map((post) => (
                  <article key={post.id} className="blog-card">
                    <span className="blog-date">{fmtDate(post.date)}</span>
                    <h3>
                      <a href={`/blog/${post.slug}`}>{post.title}</a>
                    </h3>
                    <p>{excerpt(post.text)}</p>
                    <a className="text-link" href={`/blog/${post.slug}`}>
                      Read post <span aria-hidden="true">↗</span>
                    </a>
                  </article>
                ))}
            </div>
            <p className="blog-more">
              <a className="text-link" href="/blog">
                View all posts <span aria-hidden="true">↗</span>
              </a>
            </p>
          </section>
        )}
        <section className="contact-banner" id="contact">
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
            <a className="button button-pink" href={site.phoneHref}>
              Call {site.phone} <span aria-hidden="true">↗</span>
            </a>
            <a
              className="button button-ghost"
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              Find us on Instagram <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
      <SiteFooter site={site} />
    </>
  );
}
