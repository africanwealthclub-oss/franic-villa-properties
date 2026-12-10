'use client';

import { FormEvent, useState } from 'react';
import { useParams } from 'next/navigation';
import SiteHeader from '../../../components/SiteHeader';
import SiteFooter from '../../../components/SiteFooter';
import PropertyCard from '../../../components/PropertyCard';
import { addEnquiry, useStore } from '../../../lib/store';
import { labelForCategory } from '../../../lib/data';

export default function PropertyDetailPage() {
  const params = useParams();
  const id = typeof params.id === 'string' ? params.id : '';
  const [data, setData] = useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const item = data.properties.find((p) => p.id === id);
  const related = data.properties
    .filter((p) => p.id !== id && item && p.category === item.category)
    .slice(0, 3);

  if (!item) {
    return (
      <>
        <SiteHeader active="/properties" />
        <main id="main">
          <section className="section">
            <p className="eyebrow">
              <span /> NOT FOUND
            </p>
            <h2>This property could not be found.</h2>
            <p className="section-intro">
              It may have been removed. Browse the current examples or speak with our team.
            </p>
            <a className="button button-pink" href="/properties">
              Browse properties <span aria-hidden="true">↗</span>
            </a>
          </section>
        </main>
        <SiteFooter site={data.site} />
      </>
    );
  }

  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setData(
      addEnquiry(data, {
        name: name.trim(),
        contact: contact.trim(),
        message: message.trim() || `Enquiry about ${item!.title}.`,
        propertyId: item!.id,
        propertyTitle: item!.title,
      }),
    );
    setSent(true);
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader active="/properties" />
      <main id="main">
        <section className="detail-wrap">
          <p className="crumbs">
            <a href="/">Home</a> <span aria-hidden="true">/</span>{' '}
            <a href="/properties">Properties</a> <span aria-hidden="true">/</span> {item.title}
          </p>
          <div className="detail-grid">
            <div className="detail-gallery">
              <div className="detail-main">
                <img src={item.images[activeImage] || item.image} alt={item.title} />
                <span className="card-tag">{item.tag}</span>
              </div>
              <div className="detail-thumbs">
                {item.images.map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    className={i === activeImage ? 'thumb-active' : ''}
                    onClick={() => setActiveImage(i)}
                    aria-label={`View photo ${i + 1}`}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            </div>
            <div className="detail-info">
              <p className="eyebrow">
                <span /> {labelForCategory(data.categories, item.category).toUpperCase()} · {item.locationLabel.toUpperCase()}
              </p>
              <h1>{item.title}</h1>
              <p className="detail-desc">{item.description}</p>
              <dl className="detail-facts">
                <div>
                  <dt>Category</dt>
                  <dd>{labelForCategory(data.categories, item.category)}</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>{item.locationLabel}</dd>
                </div>
                <div>
                  <dt>Purpose</dt>
                  <dd>{item.purpose === 'buy' ? 'Buying' : 'Investing'}</dd>
                </div>
                <div>
                  <dt>Price</dt>
                  <dd>{item.priceNote}</dd>
                </div>
              </dl>
              <p className="disclaimer">
                Illustrative category example, not a confirmed listing. Availability and verified
                property details are confirmed directly with our team.
              </p>
              <div className="detail-actions">
                <a className="button button-pink" href={data.site.phoneHref}>
                  Call {data.site.phone} <span aria-hidden="true">↗</span>
                </a>
                <a className="button button-ghost-dark" href="#enquire">
                  Enquire below <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="section enquiry-section" id="enquire">
          <div className="enquiry-grid">
            <div>
              <p className="eyebrow">
                <span /> ENQUIRE ABOUT THIS PROPERTY
              </p>
              <h2>Ask us about {item.title}.</h2>
              <p className="section-intro">
                Tell us a little about what you are looking for and we will come back to you. No
                promises, no pressure — just a conversation.
              </p>
            </div>
            {sent ? (
              <div className="form-success" role="status">
                <strong>Thank you, {name.split(' ')[0]}.</strong>
                <p>
                  Your enquiry about {item.title} has been received. Our team will be in touch
                  shortly.
                </p>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setContact('');
                    setMessage('');
                  }}
                >
                  Send another enquiry <span aria-hidden="true">↗</span>
                </button>
              </div>
            ) : (
              <form className="enquiry-form" onSubmit={submitEnquiry}>
                <label>
                  <span>Your name</span>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    autoComplete="name"
                  />
                </label>
                <label>
                  <span>Phone or email</span>
                  <input
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="How should we reach you?"
                    autoComplete="tel"
                  />
                </label>
                <label>
                  <span>Message</span>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={`I would like to know more about ${item.title}.`}
                    rows={4}
                  />
                </label>
                <button className="button button-pink" type="submit">
                  Send enquiry <span aria-hidden="true">↗</span>
                </button>
              </form>
            )}
          </div>
        </section>
        {related.length > 0 && (
          <section className="section related-section">
            <div className="section-top">
              <div>
                <p className="eyebrow">
                  <span /> KEEP EXPLORING
                </p>
                <h2>Similar properties.</h2>
              </div>
              <a className="text-link" href="/properties">
                View all properties <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="property-grid">
              {related.map((p) => (
                <PropertyCard key={p.id} item={p} />
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter site={data.site} />
    </>
  );
}
