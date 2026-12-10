// Public blog list. Seeded empty — shows an honest empty state until the
// client adds a post in /admin.
'use client';

import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import { useStore } from '../../lib/store';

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

export default function BlogPage() {
  const [data] = useStore();
  const posts = [...data.posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader active="/blog" />
      <main id="main">
        <section className="page-hero">
          <div>
            <p className="eyebrow light">
              <span /> BLOG
            </p>
            <h1>
              Notes on <em>property.</em>
            </h1>
            <p>
              Thoughts and updates from Franic Villa Properties — on homes, business spaces and
              investing with purpose.
            </p>
          </div>
        </section>
        <section className="section blog-section">
          {posts.length === 0 ? (
            <div className="no-results">
              <p>No posts yet.</p>
              <p>
                We will share notes here soon. In the meantime, speak with our team about any
                property question.
              </p>
              <a className="text-link" href="/contact">
                Start a conversation <span aria-hidden="true">↗</span>
              </a>
            </div>
          ) : (
            <div className="blog-grid">
              {posts.map((post) => (
                <article key={post.id} className="blog-card">
                  <span className="blog-date">{fmtDate(post.date)}</span>
                  <h2>
                    <a href={`/blog/${post.slug}`}>{post.title}</a>
                  </h2>
                  <p>{excerpt(post.text)}</p>
                  <a className="text-link" href={`/blog/${post.slug}`}>
                    Read post <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
          )}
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
