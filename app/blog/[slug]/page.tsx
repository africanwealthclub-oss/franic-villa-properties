// Public blog post detail. Posts are written in /admin; an unknown slug
// shows an honest not-found state.
'use client';

import { useParams } from 'next/navigation';
import SiteHeader from '../../../components/SiteHeader';
import SiteFooter from '../../../components/SiteFooter';
import { useStore } from '../../../lib/store';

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

export default function BlogPostPage() {
  const params = useParams();
  const slug = typeof params.slug === 'string' ? params.slug : '';
  const [data] = useStore();
  const post = data.posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <>
        <SiteHeader active="/blog" />
        <main id="main">
          <section className="section">
            <p className="eyebrow">
              <span /> NOT FOUND
            </p>
            <h2>This post could not be found.</h2>
            <p className="section-intro">
              It may have been removed. Browse the latest notes or speak with our team.
            </p>
            <a className="button button-pink" href="/blog">
              Back to the blog <span aria-hidden="true">↗</span>
            </a>
          </section>
        </main>
        <SiteFooter site={data.site} />
      </>
    );
  }

  const paragraphs = post.text.split(/\n\s*\n/).filter((p) => p.trim());

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader active="/blog" />
      <main id="main">
        <section className="section blog-post">
          <p className="crumbs">
            <a href="/">Home</a> <span aria-hidden="true">/</span>{' '}
            <a href="/blog">Blog</a> <span aria-hidden="true">/</span> {post.title}
          </p>
          <p className="eyebrow">
            <span /> {fmtDate(post.date).toUpperCase()}
          </p>
          <h1>{post.title}</h1>
          <div className="blog-body">
            {paragraphs.map((p, i) => (
              <p key={i}>{p.trim()}</p>
            ))}
          </div>
          <a className="text-link" href="/blog">
            ← Back to all posts
          </a>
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
