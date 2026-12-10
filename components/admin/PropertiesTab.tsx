// Properties admin tab: list / add / edit / delete.
// The Overview "Add property" quick action sets a session flag
// (fvp-open-add) and navigates here; the form opens on arrival.
'use client';

import { FormEvent, useEffect, useState } from 'react';
import { loadStore } from '../../lib/store';
import {
  labelForCategory,
  type Category,
  type Property,
} from '../../lib/data';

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

export default function PropertiesTab({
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

  useEffect(() => {
    try {
      if (sessionStorage.getItem('fvp-open-add') === '1') {
        sessionStorage.removeItem('fvp-open-add');
        setAdding(true);
      }
    } catch {
      // ignore
    }
  }, []);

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
                <td>{labelForCategory(data.categories, p.category)}</td>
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
          categories={data.categories}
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
  categories,
  initial,
  onClose,
  onSave,
}: {
  categories: { id: string; label: string }[];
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
                set('tag', labelForCategory(categories, c));
              }}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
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
