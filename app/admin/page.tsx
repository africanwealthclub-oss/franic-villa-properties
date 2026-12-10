'use client';

import { FormEvent, useEffect, useState } from 'react';
import { LOGO_SRC } from '../../lib/logo';
import { DEMO_EMAIL, DEMO_PASSWORD, ADMIN_SESSION_KEY } from '../../lib/admin-auth';
import { loadStore, useStore } from '../../lib/store';
import {
  CATEGORY_LABELS,
  type Category,
  type Enquiry,
  type Property,
  type SiteContent,
} from '../../lib/data';

type Tab = 'properties' | 'site' | 'enquiries';

const emptyProperty: Omit<Property, 'id' | 'images' | 'priceNote' | 'illustrative'> = {
  title: '',
  category: 'residential',
  location: 'redhill',
  locationLabel: 'Redhill, Kiambu',
  purpose: 'buy',
  tag: 'Residential',
  description: '',
  image: '',
};

export default function AdminPage() {
  const [data, setData] = useStore();
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [loginError, setLoginError] = useState('');
  const [tab, setTab] = useState<Tab>('properties');

  useEffect(() => {
    try {
      if (sessionStorage.getItem(ADMIN_SESSION_KEY) === '1') setAuthed(true);
    } catch {
      // ignore
    }
  }, []);

  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      } catch {
        // ignore
      }
      setAuthed(true);
      setLoginError('');
    } else {
      setLoginError('Those demo details do not match. Use the pre-filled demo login.');
    }
  }

  function signOut() {
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // ignore
    }
    setAuthed(false);
  }

  if (!authed) {
    return (
      <main className="admin-login-wrap">
        <form className="admin-login" onSubmit={signIn}>
          <img src={LOGO_SRC} alt="Franic Villa Properties" />
          <h1>Admin dashboard</h1>
          <p className="admin-login-sub">
            Update properties, site content and enquiries for the Franic Villa Properties demo.
          </p>
          <p className="demo-note">
            Demo login — for preview only. The details below are already filled in.
          </p>
          <label>
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
            />
          </label>
          <label>
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </label>
          {loginError && (
            <p className="admin-error" role="alert">
              {loginError}
            </p>
          )}
          <button className="button button-pink admin-login-btn" type="submit">
            Sign in to admin <span aria-hidden="true">→</span>
          </button>
          <a className="text-link" href="/">
            ← Back to the website
          </a>
        </form>
      </main>
    );
  }

  const newCount = data.enquiries.filter((e) => !e.read).length;

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <div className="admin-brand">
          <img src={LOGO_SRC} alt="" />
          <span>
            Franic Villa Properties <em>Admin</em>
          </span>
        </div>
        <div className="admin-header-right">
          <span className="admin-demo-pill">Demo</span>
          <a className="admin-view-site" href="/" target="_blank" rel="noopener noreferrer">
            View site ↗
          </a>
          <button type="button" className="admin-signout" onClick={signOut}>
            Sign out
          </button>
        </div>
      </header>
      <nav className="admin-tabs" aria-label="Admin sections">
        <button
          type="button"
          className={tab === 'properties' ? 'tab-active' : ''}
          onClick={() => setTab('properties')}
        >
          Properties <span className="tab-count">{data.properties.length}</span>
        </button>
        <button
          type="button"
          className={tab === 'site' ? 'tab-active' : ''}
          onClick={() => setTab('site')}
        >
          Site content
        </button>
        <button
          type="button"
          className={tab === 'enquiries' ? 'tab-active' : ''}
          onClick={() => setTab('enquiries')}
        >
          Enquiries{' '}
          {newCount > 0 && <span className="tab-count tab-count-new">{newCount} new</span>}
        </button>
      </nav>
      <main className="admin-main">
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
        {tab === 'properties' && <PropertiesTab data={data} setData={setData} />}
        {tab === 'site' && <SiteTab data={data} setData={setData} />}
        {tab === 'enquiries' && <EnquiriesTab data={data} setData={setData} />}
      </main>
    </div>
  );
}

function PropertiesTab({
  data,
  setData,
}: {
  data: ReturnType<typeof loadStore>;
  setData: (next: ReturnType<typeof loadStore>) => void;
}) {
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<Property | null>(null);
  const [adding, setAdding] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const perPage = 5;
  const pages = Math.max(1, Math.ceil(data.properties.length / perPage));
  const safePage = Math.min(page, pages);
  const rows = data.properties.slice((safePage - 1) * perPage, safePage * perPage);

  function remove(id: string) {
    setData({ ...data, properties: data.properties.filter((p) => p.id !== id) });
    setConfirmDelete(null);
  }

  return (
    <section className="admin-card">
      <div className="admin-card-head">
        <div>
          <h2>Properties</h2>
          <p>Edits here update the public website immediately.</p>
        </div>
        <button
          type="button"
          className="button button-pink admin-add-btn"
          onClick={() => setAdding(true)}
        >
          + Add property
        </button>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Property</th>
              <th>Category</th>
              <th>Location</th>
              <th>Purpose</th>
              <th>Price</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id}>
                <td>
                  <span className="admin-prop">
                    <img src={p.image} alt="" />
                    <span>
                      <strong>{p.title}</strong>
                      <small>{p.description}</small>
                    </span>
                  </span>
                </td>
                <td>{CATEGORY_LABELS[p.category]}</td>
                <td>{p.locationLabel}</td>
                <td>{p.purpose === 'buy' ? 'Buying' : 'Investing'}</td>
                <td>{p.priceNote}</td>
                <td className="admin-row-actions">
                  <button type="button" onClick={() => setEditing(p)}>
                    Edit
                  </button>
                  <button
                    type="button"
                    className="danger"
                    onClick={() => setConfirmDelete(p.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="admin-pager">
        <span>
          Page {safePage} of {pages} · {data.properties.length} properties
        </span>
        <span>
          <button type="button" disabled={safePage <= 1} onClick={() => setPage(safePage - 1)}>
            ← Prev
          </button>
          <button
            type="button"
            disabled={safePage >= pages}
            onClick={() => setPage(safePage + 1)}
          >
            Next →
          </button>
        </span>
      </div>
      {confirmDelete && (
        <div className="modal-backdrop" onClick={() => setConfirmDelete(null)}>
          <div
            className="modal-box"
            role="dialog"
            aria-modal="true"
            aria-label="Confirm delete"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Delete this property?</h3>
            <p>
              “{data.properties.find((p) => p.id === confirmDelete)?.title}” will be removed from
              the public website immediately.
            </p>
            <div className="modal-actions">
              <button type="button" onClick={() => setConfirmDelete(null)}>
                Cancel
              </button>
              <button
                type="button"
                className="button button-pink"
                onClick={() => remove(confirmDelete)}
              >
                Delete property
              </button>
            </div>
          </div>
        </div>
      )}
      {(adding || editing) && (
        <PropertyForm
          initial={editing ?? null}
          onClose={() => {
            setAdding(false);
            setEditing(null);
          }}
          onSave={(saved) => {
            if (editing) {
              setData({
                ...data,
                properties: data.properties.map((p) => (p.id === saved.id ? saved : p)),
              });
            } else {
              setData({ ...data, properties: [saved, ...data.properties] });
            }
            setAdding(false);
            setEditing(null);
          }}
        />
      )}
    </section>
  );
}

function PropertyForm({
  initial,
  onClose,
  onSave,
}: {
  initial: Property | null;
  onClose: () => void;
  onSave: (p: Property) => void;
}) {
  const [form, setForm] = useState({
    title: initial?.title ?? '',
    category: (initial?.category ?? 'residential') as Category,
    location: (initial?.location ?? 'redhill') as Property['location'],
    locationLabel: initial?.locationLabel ?? 'Redhill, Kiambu',
    purpose: (initial?.purpose ?? 'buy') as Property['purpose'],
    tag: initial?.tag ?? 'Residential',
    description: initial?.description ?? '',
    image: initial?.image ?? '',
  });
  const set = (key: keyof typeof form, value: string) => setForm({ ...form, [key]: value });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.title.trim() || !form.description.trim() || !form.image.trim()) return;
    const images = initial?.images?.length
      ? [form.image, ...initial.images.filter((src) => src !== form.image)].slice(0, 3)
      : [form.image];
    onSave({
      ...form,
      id: initial?.id ?? `p${Date.now()}`,
      images,
      priceNote: 'Price on enquiry',
      illustrative: true,
    });
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-box modal-wide"
        role="dialog"
        aria-modal="true"
        aria-label={initial ? 'Edit property' : 'Add property'}
        onClick={(e) => e.stopPropagation()}
      >
        <h3>{initial ? 'Edit property' : 'Add property'}</h3>
        <form onSubmit={submit} className="admin-form">
          <label className="span-2">
            <span>Title</span>
            <input required value={form.title} onChange={(e) => set('title', e.target.value)} />
          </label>
          <label>
            <span>Category</span>
            <select
              value={form.category}
              onChange={(e) => {
                const c = e.target.value as Category;
                set('category', c);
                set('tag', CATEGORY_LABELS[c]);
              }}
            >
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
              <option value="investment">Investment</option>
            </select>
          </label>
          <label>
            <span>Purpose</span>
            <select value={form.purpose} onChange={(e) => set('purpose', e.target.value)}>
              <option value="buy">Buying</option>
              <option value="invest">Investing</option>
            </select>
          </label>
          <label>
            <span>Location</span>
            <select value={form.location} onChange={(e) => set('location', e.target.value)}>
              <option value="redhill">Redhill, Kiambu</option>
              <option value="kiambu">Kiambu</option>
              <option value="nairobi">Nairobi</option>
              <option value="all">Explore locations</option>
            </select>
          </label>
          <label>
            <span>Location label (shown on the card)</span>
            <input
              value={form.locationLabel}
              onChange={(e) => set('locationLabel', e.target.value)}
            />
          </label>
          <label className="span-2">
            <span>Image URL</span>
            <input
              required
              value={form.image}
              onChange={(e) => set('image', e.target.value)}
              placeholder="https://…"
            />
          </label>
          <label className="span-2">
            <span>Description</span>
            <textarea
              required
              rows={3}
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
            />
          </label>
          <p className="admin-hint span-2">
            Listings are illustrative examples and always show “Price on enquiry” — no prices are
            set here.
          </p>
          <div className="modal-actions span-2">
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="button button-pink">
              {initial ? 'Save changes' : 'Add property'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function SiteTab({
  data,
  setData,
}: {
  data: ReturnType<typeof loadStore>;
  setData: (next: ReturnType<typeof loadStore>) => void;
}) {
  const [form, setForm] = useState<SiteContent>(data.site);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setForm(data.site);
  }, [data.site]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const digits = form.phone.replace(/\D/g, '');
    setData({
      ...data,
      site: { ...form, phoneHref: digits ? `tel:${digits}` : form.phoneHref },
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  }

  const set = (key: keyof SiteContent, value: string) => setForm({ ...form, [key]: value });

  return (
    <section className="admin-card">
      <div className="admin-card-head">
        <div>
          <h2>Site content</h2>
          <p>Changes here update the homepage hero and contact details immediately.</p>
        </div>
        {saved && (
          <span className="admin-saved" role="status">
            ✓ Saved — live on the site
          </span>
        )}
      </div>
      <form onSubmit={submit} className="admin-form">
        <label className="span-2">
          <span>Hero headline</span>
          <input value={form.heroHeadline} onChange={(e) => set('heroHeadline', e.target.value)} />
        </label>
        <label className="span-2">
          <span>Hero copy</span>
          <textarea rows={2} value={form.heroCopy} onChange={(e) => set('heroCopy', e.target.value)} />
        </label>
        <label>
          <span>Phone number</span>
          <input value={form.phone} onChange={(e) => set('phone', e.target.value)} />
        </label>
        <label>
          <span>Location</span>
          <input value={form.location} onChange={(e) => set('location', e.target.value)} />
        </label>
        <label className="span-2">
          <span>Instagram URL</span>
          <input value={form.instagram} onChange={(e) => set('instagram', e.target.value)} />
        </label>
        <div className="modal-actions span-2">
          <button type="submit" className="button button-pink">
            Save site content
          </button>
        </div>
      </form>
    </section>
  );
}

function EnquiriesTab({
  data,
  setData,
}: {
  data: ReturnType<typeof loadStore>;
  setData: (next: ReturnType<typeof loadStore>) => void;
}) {
  const [page, setPage] = useState(1);
  const [viewing, setViewing] = useState<Enquiry | null>(null);
  const perPage = 5;
  const pages = Math.max(1, Math.ceil(data.enquiries.length / perPage));
  const safePage = Math.min(page, pages);
  const rows = data.enquiries.slice((safePage - 1) * perPage, safePage * perPage);

  function markRead(id: string) {
    setData({
      ...data,
      enquiries: data.enquiries.map((e) => (e.id === id ? { ...e, read: true } : e)),
    });
  }

  function remove(id: string) {
    setData({ ...data, enquiries: data.enquiries.filter((e) => e.id !== id) });
    setViewing(null);
  }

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

  return (
    <section className="admin-card">
      <div className="admin-card-head">
        <div>
          <h2>Enquiries</h2>
          <p>Submitted from the contact page and property pages.</p>
        </div>
      </div>
      {data.enquiries.length === 0 ? (
        <p className="admin-empty">
          No enquiries yet. When a visitor sends one from the website, it will appear here.
        </p>
      ) : (
        <>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Property</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {rows.map((e) => (
                  <tr key={e.id} className={e.read ? '' : 'row-new'}>
                    <td>{fmtDate(e.date)}</td>
                    <td>
                      <strong>{e.name}</strong>
                    </td>
                    <td>{e.contact}</td>
                    <td>{e.propertyTitle ?? '—'}</td>
                    <td className="clip">{e.message}</td>
                    <td>{e.read ? 'Read' : 'New'}</td>
                    <td className="admin-row-actions">
                      <button
                        type="button"
                        onClick={() => {
                          setViewing(e);
                          markRead(e.id);
                        }}
                      >
                        View
                      </button>
                      <button type="button" className="danger" onClick={() => remove(e.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="admin-pager">
            <span>
              Page {safePage} of {pages} · {data.enquiries.length} enquiries
            </span>
            <span>
              <button type="button" disabled={safePage <= 1} onClick={() => setPage(safePage - 1)}>
                ← Prev
              </button>
              <button
                type="button"
                disabled={safePage >= pages}
                onClick={() => setPage(safePage + 1)}
              >
                Next →
              </button>
            </span>
          </div>
        </>
      )}
      {viewing && (
        <div className="modal-backdrop" onClick={() => setViewing(null)}>
          <div
            className="modal-box"
            role="dialog"
            aria-modal="true"
            aria-label="Enquiry detail"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Enquiry from {viewing.name}</h3>
            <dl className="modal-facts">
              <div>
                <dt>Date</dt>
                <dd>{fmtDate(viewing.date)}</dd>
              </div>
              <div>
                <dt>Contact</dt>
                <dd>{viewing.contact}</dd>
              </div>
              <div>
                <dt>Property</dt>
                <dd>{viewing.propertyTitle ?? 'General enquiry'}</dd>
              </div>
            </dl>
            <p className="modal-message">{viewing.message}</p>
            <div className="modal-actions">
              <button type="button" className="danger" onClick={() => remove(viewing.id)}>
                Delete
              </button>
              <button type="button" className="button button-pink" onClick={() => setViewing(null)}>
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
