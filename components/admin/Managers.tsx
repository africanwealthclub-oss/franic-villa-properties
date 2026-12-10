// Admin managers for Blog, Categories and Settings.
// Same list + modal-form patterns as the Properties manager, same
// localStorage store, same brand styling.
'use client';

import { FormEvent, useEffect, useState } from 'react';
import { loadStore } from '../../lib/store';
import type { BlogPost, CategoryItem } from '../../lib/data';

type Props = {
  data: ReturnType<typeof loadStore>;
  setData: (next: ReturnType<typeof loadStore>) => void;
};

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

function uniqueSlug(base: string, taken: string[]) {
  let slug = base || 'item';
  let i = 2;
  while (taken.includes(slug)) {
    slug = `${base}-${i}`;
    i += 1;
  }
  return slug;
}

function useSavedFlag() {
  const [saved, setSaved] = useState(false);
  function flash() {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  }
  return { saved, flash };
}

function Modal({
  label,
  title,
  onClose,
  children,
}: {
  label: string;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-box modal-wide"
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
      >
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  );
}

function ConfirmDelete({
  title,
  body,
  onCancel,
  onConfirm,
}: {
  title: string;
  body: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div
        className="modal-box"
        role="dialog"
        aria-modal="true"
        aria-label="Confirm delete"
        onClick={(e) => e.stopPropagation()}
      >
        <h3>{title}</h3>
        <p>{body}</p>
        <div className="modal-actions">
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="button button-pink" onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Blog ---------------- */

export function BlogTab({ data, setData }: Props) {
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [adding, setAdding] = useState(false);
  const [deleting, setDeleting] = useState<BlogPost | null>(null);
  const posts = [...data.posts].sort((a, b) => b.date.localeCompare(a.date));

  function save(item: BlogPost) {
    if (editing) {
      setData({ ...data, posts: data.posts.map((p) => (p.id === item.id ? item : p)) });
    } else {
      setData({ ...data, posts: [item, ...data.posts] });
    }
    setAdding(false);
    setEditing(null);
  }

  return (
    <section className="admin-card">
      <div className="admin-card-head">
        <div>
          <h2>Blog</h2>
          <p>Posts appear on the public /blog page as soon as you add one.</p>
        </div>
        <button
          type="button"
          className="button button-pink admin-add-btn"
          onClick={() => setAdding(true)}
        >
          + New post
        </button>
      </div>
      {posts.length === 0 ? (
        <p className="admin-empty">
          No posts yet. Write the first one — the public blog page shows an honest “No posts
          yet” note until then.
        </p>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Slug</th>
                <th>Date</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.id}>
                  <td>
                    <strong>{p.title}</strong>
                  </td>
                  <td>/blog/{p.slug}</td>
                  <td>{p.date}</td>
                  <td className="admin-row-actions">
                    <button type="button" onClick={() => setEditing(p)}>
                      Edit
                    </button>
                    <button type="button" className="danger" onClick={() => setDeleting(p)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {deleting && (
        <ConfirmDelete
          title="Delete this post?"
          body={`“${deleting.title}” will be removed from the public blog.`}
          onCancel={() => setDeleting(null)}
          onConfirm={() => {
            setData({ ...data, posts: data.posts.filter((p) => p.id !== deleting.id) });
            setDeleting(null);
          }}
        />
      )}
      {(adding || editing) && (
        <BlogForm
          initial={editing ?? null}
          takenSlugs={data.posts.filter((p) => p.id !== editing?.id).map((p) => p.slug)}
          onClose={() => {
            setAdding(false);
            setEditing(null);
          }}
          onSave={save}
        />
      )}
    </section>
  );
}

function BlogForm({
  initial,
  takenSlugs,
  onClose,
  onSave,
}: {
  initial: BlogPost | null;
  takenSlugs: string[];
  onClose: () => void;
  onSave: (p: BlogPost) => void;
}) {
  const today = new Date().toISOString().slice(0, 10);
  const [form, setForm] = useState({
    title: initial?.title ?? '',
    text: initial?.text ?? '',
    date: initial?.date ?? today,
  });
  const set = (key: keyof typeof form, value: string) => setForm({ ...form, [key]: value });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.title.trim() || !form.text.trim()) return;
    const slug = initial?.slug ?? uniqueSlug(slugify(form.title), takenSlugs);
    onSave({ ...form, id: initial?.id ?? `b${Date.now()}`, slug });
  }

  return (
    <Modal label={initial ? 'Edit post' : 'New post'} title={initial ? 'Edit post' : 'New post'} onClose={onClose}>
      <form onSubmit={submit} className="admin-form">
        <label className="span-2">
          <span>Title</span>
          <input required value={form.title} onChange={(e) => set('title', e.target.value)} />
        </label>
        <label>
          <span>Date</span>
          <input
            type="date"
            value={form.date}
            onChange={(e) => set('date', e.target.value)}
          />
        </label>
        <label>
          <span>Link</span>
          <input
            value={initial ? `/blog/${initial.slug}` : 'Generated from the title'}
            disabled
          />
        </label>
        <label className="span-2">
          <span>Post text</span>
          <textarea
            required
            rows={8}
            value={form.text}
            onChange={(e) => set('text', e.target.value)}
            placeholder="Write the post here. Blank lines separate paragraphs."
          />
        </label>
        <div className="modal-actions span-2">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="button button-pink">
            {initial ? 'Save changes' : 'Publish post'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

/* ---------------- Categories ---------------- */

export function CategoriesTab({ data, setData }: Props) {
  const [editing, setEditing] = useState<CategoryItem | null>(null);
  const [adding, setAdding] = useState(false);
  const [deleting, setDeleting] = useState<CategoryItem | null>(null);

  function countFor(id: string) {
    return data.properties.filter((p) => p.category === id).length;
  }

  function save(item: CategoryItem) {
    if (editing) {
      setData({
        ...data,
        categories: data.categories.map((c) => (c.id === item.id ? item : c)),
      });
    } else {
      setData({ ...data, categories: [...data.categories, item] });
    }
    setAdding(false);
    setEditing(null);
  }

  return (
    <section className="admin-card">
      <div className="admin-card-head">
        <div>
          <h2>Categories</h2>
          <p>
            The property types used by the listing filters on the homepage and the properties
            page. Rename a label and it updates everywhere.
          </p>
        </div>
        <button
          type="button"
          className="button button-pink admin-add-btn"
          onClick={() => setAdding(true)}
        >
          + Add category
        </button>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Properties</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {data.categories.map((c) => {
              const count = countFor(c.id);
              return (
                <tr key={c.id}>
                  <td>
                    <strong>{c.label}</strong>
                  </td>
                  <td>
                    {count} {count === 1 ? 'property' : 'properties'}
                  </td>
                  <td className="admin-row-actions">
                    <button type="button" onClick={() => setEditing(c)}>
                      Rename
                    </button>
                    <button
                      type="button"
                      className="danger"
                      disabled={count > 0}
                      title={
                        count > 0
                          ? 'In use by properties — reassign them first'
                          : 'Delete this category'
                      }
                      onClick={() => setDeleting(c)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="admin-hint" style={{ marginTop: 12 }}>
        A category in use by properties cannot be deleted — change those properties to another
        category first. The category pages (/residential, /commercial, /investment) keep their
        own copy.
      </p>
      {deleting && (
        <ConfirmDelete
          title="Delete this category?"
          body={`“${deleting.label}” will be removed from the listing filters.`}
          onCancel={() => setDeleting(null)}
          onConfirm={() => {
            setData({
              ...data,
              categories: data.categories.filter((c) => c.id !== deleting.id),
            });
            setDeleting(null);
          }}
        />
      )}
      {(adding || editing) && (
        <CategoryForm
          initial={editing ?? null}
          takenIds={data.categories.filter((c) => c.id !== editing?.id).map((c) => c.id)}
          onClose={() => {
            setAdding(false);
            setEditing(null);
          }}
          onSave={save}
        />
      )}
    </section>
  );
}

function CategoryForm({
  initial,
  takenIds,
  onClose,
  onSave,
}: {
  initial: CategoryItem | null;
  takenIds: string[];
  onClose: () => void;
  onSave: (c: CategoryItem) => void;
}) {
  const [label, setLabel] = useState(initial?.label ?? '');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!label.trim()) return;
    const id = initial?.id ?? uniqueSlug(slugify(label), takenIds);
    onSave({ id, label: label.trim() });
  }

  return (
    <Modal
      label={initial ? 'Rename category' : 'Add category'}
      title={initial ? 'Rename category' : 'Add category'}
      onClose={onClose}
    >
      <form onSubmit={submit} className="admin-form">
        <label className="span-2">
          <span>Category label</span>
          <input
            required
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="e.g. Land"
          />
        </label>
        <p className="admin-hint span-2">
          The label is what visitors see in the filters. New categories get a link
          automatically from the label.
        </p>
        <div className="modal-actions span-2">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="button button-pink">
            {initial ? 'Save changes' : 'Add category'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

/* ---------------- Settings ---------------- */

export function SettingsForm({ data, setData }: Props) {
  const [form, setForm] = useState({
    siteName: data.site.siteName,
    tagline: data.site.tagline,
    footerNote: data.site.footerNote,
    enquiryEmail: data.site.enquiryEmail,
  });
  const { saved, flash } = useSavedFlag();

  useEffect(() => {
    setForm({
      siteName: data.site.siteName,
      tagline: data.site.tagline,
      footerNote: data.site.footerNote,
      enquiryEmail: data.site.enquiryEmail,
    });
  }, [data.site.siteName, data.site.tagline, data.site.footerNote, data.site.enquiryEmail]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setData({ ...data, site: { ...data.site, ...form } });
    flash();
  }

  const set = (key: keyof typeof form, value: string) => setForm({ ...form, [key]: value });

  return (
    <section className="admin-card">
      <div className="admin-card-head">
        <div>
          <h2>Settings</h2>
          <p>Site-wide details shown across the website.</p>
        </div>
        {saved && (
          <span className="admin-saved" role="status">
            ✓ Saved — live on the site
          </span>
        )}
      </div>
      <form onSubmit={submit} className="admin-form">
        <label className="span-2">
          <span>Site name</span>
          <input value={form.siteName} onChange={(e) => set('siteName', e.target.value)} />
        </label>
        <label className="span-2">
          <span>Tagline</span>
          <input
            value={form.tagline}
            onChange={(e) => set('tagline', e.target.value)}
            placeholder="Property, with purpose."
          />
        </label>
        <label className="span-2">
          <span>Footer note</span>
          <textarea
            rows={2}
            value={form.footerNote}
            onChange={(e) => set('footerNote', e.target.value)}
          />
        </label>
        <label className="span-2">
          <span>Enquiry email</span>
          <input
            type="email"
            value={form.enquiryEmail}
            onChange={(e) => set('enquiryEmail', e.target.value)}
          />
        </label>
        <p className="admin-hint span-2">
          The enquiry email is shown on the contact page and in the footer, so visitors can
          write to the team directly.
        </p>
        <div className="modal-actions span-2">
          <button type="submit" className="button button-pink">
            Save settings
          </button>
        </div>
      </form>
    </section>
  );
}
