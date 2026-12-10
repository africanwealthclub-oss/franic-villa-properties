'use client';

import { useState } from 'react';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import PropertyCard from '../../components/PropertyCard';
import { useStore } from '../../lib/store';
import { labelForCategory } from '../../lib/data';

type SortKey = 'newest' | 'title' | 'category';

export default function PropertiesPage() {
  const [data] = useStore();
  const [filters, setFilters] = useState({ category: 'all', location: 'all', purpose: 'all' });
  const [sort, setSort] = useState<SortKey>('newest');

  const shown = data.properties
    .filter(
      (item) =>
        (filters.category === 'all' || item.category === filters.category) &&
        (filters.location === 'all' || item.location === filters.location || item.location === 'all') &&
        (filters.purpose === 'all' || item.purpose === filters.purpose),
    )
    .slice();
  // "Newest" is the most recently added listing first — new properties are
  // added to the top of the list, so reverse order is newest first.
  if (sort === 'newest') shown.reverse();
  if (sort === 'title') shown.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === 'category')
    shown.sort(
      (a, b) =>
        labelForCategory(data.categories, a.category).localeCompare(
          labelForCategory(data.categories, b.category),
        ) || a.title.localeCompare(b.title),
    );

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader active="/properties" />
      <main id="main">
        <section className="page-hero">
          <div>
            <p className="eyebrow light">
              <span /> PROPERTIES
            </p>
            <h1>
              Explore <em>possibilities.</em>
            </h1>
            <p>
              A considered starting point for your next move. Availability and property details are
              confirmed directly with our team.
            </p>
          </div>
        </section>
        <section className="section listings-section">
          <form
            className="filter-bar"
            onSubmit={(e) => e.preventDefault()}
            aria-label="Filter properties"
          >
            <label>
              <span>Type</span>
              <select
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
            <label>
              <span>Location</span>
              <select
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              >
                <option value="all">Any location</option>
                <option value="redhill">Redhill, Kiambu</option>
                <option value="kiambu">Kiambu</option>
                <option value="nairobi">Nairobi</option>
              </select>
            </label>
            <label>
              <span>Purpose</span>
              <select
                value={filters.purpose}
                onChange={(e) => setFilters({ ...filters, purpose: e.target.value })}
              >
                <option value="all">Any purpose</option>
                <option value="buy">Buying</option>
                <option value="invest">Investing</option>
              </select>
            </label>
            <label>
              <span>Sort by</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                aria-label="Sort properties"
              >
                <option value="newest">Newest first</option>
                <option value="title">Title A–Z</option>
                <option value="category">Category A–Z</option>
              </select>
            </label>
            <p className="filter-count" aria-live="polite">
              {shown.length} illustrative {shown.length === 1 ? 'property' : 'properties'}
            </p>
          </form>
          {shown.length ? (
            <div className="property-grid">
              {shown.map((item, i) => (
                <PropertyCard key={item.id} item={item} featured={i === 0} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>No examples match those filters.</p>
              <button
                type="button"
                className="text-link"
                onClick={() => setFilters({ category: 'all', location: 'all', purpose: 'all' })}
              >
                Clear filters <span aria-hidden="true">↗</span>
              </button>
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
