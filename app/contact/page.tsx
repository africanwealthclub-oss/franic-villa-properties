'use client';

import { FormEvent, useState } from 'react';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import FaqSection from '../../components/FaqSection';
import { addEnquiry, useStore } from '../../lib/store';

export default function ContactPage() {
  const [data, setData] = useStore();
  const site = data.site;
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setData(
      addEnquiry(data, {
        name: name.trim(),
        contact: contact.trim(),
        message: message.trim() || 'General enquiry.',
        propertyId: null,
        propertyTitle: null,
      }),
    );
    setSent(true);
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader active="/contact" />
      <main id="main">
        <section className="page-hero">
          <div>
            <p className="eyebrow light">
              <span /> CONTACT
            </p>
            <h1>
              Start a <em>conversation.</em>
            </h1>
            <p>
              Tell us what you’re looking for. We’ll help you take the next step — no promises, no
              pressure.
            </p>
          </div>
        </section>
        <section className="section contact-grid">
          <div className="contact-details">
            <div className="contact-card">
              <span className="contact-label">Call us</span>
              <a className="contact-big" href={site.phoneHref}>
                {site.phone}
              </a>
              <p>Call or message to connect with our team.</p>
            </div>
            <div className="contact-card">
              <span className="contact-label">Find us</span>
              <a
                className="contact-big"
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                @franicvillaproperties
              </a>
              <p>Follow us on Instagram for the latest updates.</p>
            </div>
            <div className="contact-card">
              <span className="contact-label">Email us</span>
              <a className="contact-big" href={`mailto:${site.enquiryEmail}`}>
                {site.enquiryEmail}
              </a>
              <p>Write to us about what you are looking for.</p>
            </div>
            <div className="contact-card">
              <span className="contact-label">Location</span>
              <span className="contact-big">{site.location}</span>
              <p>Kenya — a familiar place to begin exploring the possibilities.</p>
            </div>
          </div>
          <div>
            {sent ? (
              <div className="form-success" role="status">
                <strong>Thank you, {name.split(' ')[0]}.</strong>
                <p>
                  Your enquiry has been received. Our team will be in touch shortly.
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
                <p className="eyebrow">
                  <span /> SEND AN ENQUIRY
                </p>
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
                  <span>What are you looking for?</span>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="A home, a business space, or an investment opportunity…"
                    rows={5}
                  />
                </label>
                <button className="button button-pink" type="submit">
                  Send enquiry <span aria-hidden="true">↗</span>
                </button>
              </form>
            )}
          </div>
        </section>
        <section className="section next-section" aria-label="What happens next">
          <div className="section-top">
            <div>
              <p className="eyebrow">
                <span /> WHAT HAPPENS NEXT
              </p>
              <h2>After you get in touch.</h2>
            </div>
          </div>
          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">01</span>
              <h3>We get back to you</h3>
              <p>
                Our team will be in touch shortly to hear what you are looking for.
              </p>
            </article>
            <article className="step-card">
              <span className="step-number">02</span>
              <h3>We talk through options</h3>
              <p>
                We talk through the options and locations that suit your plans, with clear
                communication at every step.
              </p>
            </article>
            <article className="step-card">
              <span className="step-number">03</span>
              <h3>You decide, no pressure</h3>
              <p>
                When you are ready, we help you take the next step — without promises, pressure or
                rushed decisions.
              </p>
            </article>
          </div>
        </section>
        <FaqSection items={data.site.faqs} />
      </main>
      <SiteFooter site={site} />
    </>
  );
}
