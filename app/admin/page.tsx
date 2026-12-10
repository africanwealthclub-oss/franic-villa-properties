// Admin overview (dashboard home): KPI strip, recent enquiries,
// recent properties, and quick actions.
'use client';

import { useRouter } from 'next/navigation';
import { useStore } from '../../lib/store';
import { labelForCategory } from '../../lib/data';

export default function AdminOverviewPage() {
  const [data] = useStore();
  const router = useRouter();
  const newCount = data.enquiries.filter((e) => !e.read).length;
  const recentEnquiries = data.enquiries.slice(0, 5);
  const recentProperties = data.properties.slice(0, 5);

  const fmtDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    } catch {
      return iso;
    }
  };

  function addProperty() {
    try {
      sessionStorage.setItem('fvp-open-add', '1');
    } catch {
      // ignore
    }
    router.push('/admin/properties');
  }

  return (
    <div className="overview-wrap">
      <div className="admin-kpis">
        <div className="admin-kpi">
          <strong>{data.properties.length}</strong>
          <span>Properties listed</span>
        </div>
        <div className="admin-kpi">
          <strong>{data.enquiries.length}</strong>
          <span>Enquiries received</span>
        </div>
        <div className="admin-kpi">
          <strong>{newCount}</strong>
          <span>New enquiries</span>
        </div>
        <div className="admin-kpi">
          <strong>{data.properties.filter((p) => p.category === 'residential').length}</strong>
          <span>Residential</span>
        </div>
      </div>
      <div className="overview-grid">
        <section className="admin-card overview-card">
          <div className="admin-card-head">
            <div>
              <h2>Recent enquiries</h2>
              <p>Latest messages from the website.</p>
            </div>
            <button type="button" className="text-link" onClick={() => router.push('/admin/enquiries')}>
              View all <span aria-hidden="true">↗</span>
            </button>
          </div>
          {recentEnquiries.length === 0 ? (
            <p className="admin-empty">
              No enquiries yet. When a visitor sends one from the website, it will appear here.
            </p>
          ) : (
            <ul className="overview-list">
              {recentEnquiries.map((e) => (
                <li key={e.id} className={e.read ? '' : 'row-new'}>
                  <span>
                    <strong>{e.name}</strong>
                    <small>{e.propertyTitle ?? 'General enquiry'}</small>
                  </span>
                  <span className="overview-date">{fmtDate(e.date)}</span>
                  <span className="overview-status">{e.read ? 'Read' : 'New'}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="admin-card overview-card">
          <div className="admin-card-head">
            <div>
              <h2>Recent properties</h2>
              <p>Latest listings on the public website.</p>
            </div>
            <button type="button" className="text-link" onClick={() => router.push('/admin/properties')}>
              View all <span aria-hidden="true">↗</span>
            </button>
          </div>
          <ul className="overview-list">
            {recentProperties.map((p) => (
              <li key={p.id}>
                <span className="admin-prop">
                  <img src={p.image} alt="" />
                  <span>
                    <strong>{p.title}</strong>
                    <small>{p.locationLabel}</small>
                  </span>
                </span>
                <span className="overview-status">{labelForCategory(data.categories, p.category)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section className="admin-card overview-actions">
        <div className="admin-card-head">
          <div>
            <h2>Quick actions</h2>
            <p>Common updates, one click away.</p>
          </div>
        </div>
        <div className="quick-actions">
          <button type="button" className="button button-pink" onClick={addProperty}>
            + Add property
          </button>
          <button
            type="button"
            className="button button-ghost-dark"
            onClick={() => router.push('/admin/hero')}
          >
            Edit hero <span aria-hidden="true">→</span>
          </button>
          <a className="button button-ghost-dark" href="/" target="_blank" rel="noopener noreferrer">
            View live site <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </div>
  );
}
