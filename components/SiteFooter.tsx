import { LOGO_SRC } from '../lib/logo';
import type { SiteContent } from '../lib/data';

export default function SiteFooter({ site }: { site: SiteContent }) {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="/">
            <img src={LOGO_SRC} alt={site.siteName} />
          </a>
          <p>{site.footerNote}</p>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <a href="/properties">Properties</a>
          <a href="/residential">Residential</a>
          <a href="/commercial">Commercial</a>
          <a href="/investment">Investment</a>
          <a href="/blog">Blog</a>
        </div>
        <div className="footer-column">
          <h2>Company</h2>
          <a href="/about">About us</a>
          <a href="/contact">Contact</a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">
            Instagram ↗
          </a>
        </div>
        <div className="footer-column">
          <h2>Talk to us</h2>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={`mailto:${site.enquiryEmail}`}>{site.enquiryEmail}</a>
          <span>{site.location}</span>
          <span>Call or message to connect</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {year} {site.siteName}</span>
        <span>{site.tagline}</span>
        <span>Privacy and terms available on request.</span>
      </div>
    </footer>
  );
}
