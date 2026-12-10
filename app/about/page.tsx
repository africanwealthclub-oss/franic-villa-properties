'use client';

import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import ProcessSteps from '../../components/ProcessSteps';
import { useStore } from '../../lib/store';

export default function AboutPage() {
  const [data] = useStore();
  const site = data.site;

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader active="/about" />
      <main id="main">
        <section className="page-hero">
          <div>
            <p className="eyebrow light">
              <span /> ABOUT US
            </p>
            <h1>
              Good decisions start with the <em>right conversation.</em>
            </h1>
            <p>
              Property is personal. We help individuals, families, businesses and investors explore
              opportunities with clear communication and a focus on what matters to them.
            </p>
          </div>
        </section>
        <section className="editorial section">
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
            <h2>More informed, more considered, more human.</h2>
            <p>
              From the first conversation to your next step, our aim is to make property discovery
              feel more informed, more considered and more human.
            </p>
            <p>
              We work across residential, commercial and investment property — always starting with
              what matters to you, never with a one-size-fits-all answer.
            </p>
          </div>
        </section>
        <section className="section values-section" aria-label="Our values">
          <div className="section-top">
            <div>
              <p className="eyebrow">
                <span /> OUR VALUES
              </p>
              <h2>What we stand by.</h2>
            </div>
            <p className="section-intro">
              The same approach on every property — whether it is a home, a business space or an
              investment.
            </p>
          </div>
          <div className="values-grid">
            <article className="step-card">
              <span className="step-number">01</span>
              <h3>Property is personal</h3>
              <p>
                We start with what matters to you, never with a one-size-fits-all answer.
              </p>
            </article>
            <article className="step-card">
              <span className="step-number">02</span>
              <h3>Clear communication</h3>
              <p>Honest, clear communication at every step, from the first conversation onward.</p>
            </article>
            <article className="step-card">
              <span className="step-number">03</span>
              <h3>More human</h3>
              <p>
                Property discovery that feels more informed, more considered and more human.
              </p>
            </article>
            <article className="step-card">
              <span className="step-number">04</span>
              <h3>No pressure</h3>
              <p>Without promises, pressure or rushed decisions — you decide when you are ready.</p>
            </article>
          </div>
        </section>
        <ProcessSteps />
        {data.agents.length > 0 && (
          <section className="section team-section" aria-label="Our team">
            <div className="section-top">
              <div>
                <p className="eyebrow">
                  <span /> THE TEAM
                </p>
                <h2>People you can talk to.</h2>
              </div>
              <p className="section-intro">
                The team behind Franic Villa Properties — start with a conversation.
              </p>
            </div>
            <div className="team-grid">
              {data.agents.map((agent) => (
                <article key={agent.id} className="team-card">
                  {agent.photo && <img src={agent.photo} alt={agent.name} loading="lazy" />}
                  <h3>{agent.name}</h3>
                  <p className="team-role">{agent.role}</p>
                  <p>{agent.bio}</p>
                  {agent.phone && (
                    <a className="text-link" href={`tel:${agent.phone.replace(/\D/g, '')}`}>
                      Call {agent.phone} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}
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
