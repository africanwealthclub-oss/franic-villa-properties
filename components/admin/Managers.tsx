// Admin managers for Testimonials, Blog, Agents, Categories and Settings.
// Same list + modal-form patterns as the Properties manager, same
// localStorage store, same brand styling.
'use client';

import { FormEvent, useEffect, useState } from 'react';
import { loadStore } from '../../lib/store';
import type { Agent, BlogPost, CategoryItem, Testimonial } from '../../lib/data';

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

/* ---------------- Testimonials ---------------- */

export function TestimonialsTab({ data, setData }: Props) {
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [adding, setAdding] = useState(false);
  const [deleting, setDeleting] = useState<Testimonial | null>(null);

  function save(item: Testimonial) {
    if (editing) {
      setData({
        ...data,
        testimonials: data.testimonials.map((t) => (t.id === item.id ? item : t)),
      });
    } else {
      setData({ ...data, testimonials: [item, ...data.testimonials] });
    }
    setAdding(false);
    setEditing(null);
  }

  return (
    <section className="admin-card">
      <div className="admin-card-head">
        <div>
          <h2>Testimonials</h2>
          <p>Client quotes shown on the homepage — only when at least one exists.</p>
        </div>
        <button
          type="button"
          className="button button-pink admin-add-btn"
          onClick={() => setAdding(true)}
        >
          + Add testimonial
        </button>
      </div>
      {data.testimonials.length === 0 ? (
        <p className="admin-empty">
          No testimonials yet. Add the first one — it will appear in the “What clients say”
          section on the homepage.
        </p>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Quote</th>
                <th>Name</th>
                <th>Property / area</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {data.testimonials.map((t) => (
                <tr key={t.id}>
                  <td className="clip">“{t.quote}”</td>
                  <td>
                    <strong>{t.name}</strong>
                  </td>
                  <td>{t.area}</td>
                  <td className="admin-row-actions">
                    <button type="button" onClick={() => setEditing(t)}>
                      Edit
                    </button>
                    <button type="button" className="danger" onClick={() => setDeleting(t)}>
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
          title="Delete this testimonial?"
          body={`“${deleting.quote}” — ${deleting.name} will be removed from the homepage.`}
          onCancel={() => setDeleting(null)}
          onConfirm={() => {
            setData({
              ...data,
              testimonials: data.testimonials.filter((t) => t.id !== deleting.id),
            });
            setDeleting(null);
          }}
        />
      )}
      {(adding || editing) && (
        <TestimonialForm
          initial={editing ?? null}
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

function TestimonialForm({
  initial,
  onClose,
  onSave,
}: {
  initial: Testimonial | null;
  onClose: () => void;
  onSave: (t: Testimonial) => void;
}) {
  const [form, setForm] = useState({
    quote: initial?.quote ?? '',
    name: initial?.name ?? '',
    area: initial?.area ?? '',
  });
  const set = (key: keyof typeof form, value: string) => setForm({ ...form, [key]: value });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.quote.trim() || !form.name.trim()) return;
    onSave({ ...form, id: initial?.id ?? `t${Date.now()}` });
  }

  return (
    <Modal label={initial ? 'Edit testimonial' : 'Add testimonial'} title={initial ? 'Edit testimonial' : 'Add testimonial'} onClose={onClose}>
      <form onSubmit={submit} className="admin-form">
        <label className="span-2">
          <span>Quote</span>
          <textarea
            required
            rows={3}
            value={form.quote}
            onChange={(e) => set('quote', e.target.value)}
            placeholder="What the client said, in their own words."
          />
        </label>
        <label>
          <span>Client name</span>
          <input required value={form.name} onChange={(e) => set('name', e.target.value)} />
        </label>
        <label>
          <span>Property / area</span>
          <input
            value={form.area}
            onChange={(e) => set('area', e.target.value)}
            placeholder="e.g. Redhill, Kiambu"
          />
        </label>
        <p className="admin-hint span-2">
          Only real quotes from real clients — never invent a testimonial.
        </p>
        <div className="modal-actions span-2">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="button button-pink">
            {initial ? 'Save changes' : 'Add testimonial'}
          </button>
        </div>
      </form>
    </Modal>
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

/* ---------------- Agents ---------------- */

export function AgentsTab({ data, setData }: Props) {
  const [editing, setEditing] = useState<Agent | null>(null);
  const [adding, setAdding] = useState(false);
  const [deleting, setDeleting] = useState<Agent | null>(null);

  function save(item: Agent) {
    if (editing) {
      setData({ ...data, agents: data.agents.map((a) => (a.id === item.id ? item : a)) });
    } else {
      setData({ ...data, agents: [item, ...data.agents] });
    }
    setAdding(false);
    setEditing(null);
  }

  return (
    <section className="admin-card">
      <div className="admin-card-head">
        <div>
          <h2>Agents</h2>
          <p>Team members shown on the About page — only when at least one exists.</p>
        </div>
        <button
          type="button"
          className="button button-pink admin-add-btn"
          onClick={() => setAdding(true)}
        >
          + Add agent
        </button>
      </div>
      {data.agents.length === 0 ? (
        <p className="admin-empty">
          No agents yet. Add the first team member — the “People you can talk to” section
          appears on the About page once one exists.
        </p>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Agent</th>
                <th>Role</th>
                <th>Phone</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {data.agents.map((a) => (
                <tr key={a.id}>
                  <td>
                    <span className="admin-prop">
                      {a.photo ? (
                        <img src={a.photo} alt="" />
                      ) : (
                        <span className="admin-avatar-fallback">
                          {a.name.charAt(0).toUpperCase()}
                        </span>
                      )}
                      <span>
                        <strong>{a.name}</strong>
                        <small>{a.bio}</small>
                      </span>
                    </span>
                  </td>
                  <td>{a.role}</td>
                  <td>{a.phone}</td>
                  <td className="admin-row-actions">
                    <button type="button" onClick={() => setEditing(a)}>
                      Edit
                    </button>
                    <button type="button" className="danger" onClick={() => setDeleting(a)}>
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
          title="Delete this agent?"
          body={`${deleting.name} will be removed from the About page.`}
          onCancel={() => setDeleting(null)}
          onConfirm={() => {
            setData({ ...data, agents: data.agents.filter((a) => a.id !== deleting.id) });
            setDeleting(null);
          }}
        />
      )}
      {(adding || editing) && (
        <AgentForm
          initial={editing ?? null}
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

function AgentForm({
  initial,
  onClose,
  onSave,
}: {
  initial: Agent | null;
  onClose: () => void;
  onSave: (a: Agent) => void;
}) {
  const [form, setForm] = useState({
    name: initial?.name ?? '',
    role: initial?.role ?? '',
    phone: initial?.phone ?? '',
    photo: initial?.photo ?? '',
    bio: initial?.bio ?? '',
  });
  const set = (key: keyof typeof form, value: string) => setForm({ ...form, [key]: value });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name.trim()) return;
    onSave({ ...form, id: initial?.id ?? `a${Date.now()}` });
  }

  return (
    <Modal label={initial ? 'Edit agent' : 'Add agent'} title={initial ? 'Edit agent' : 'Add agent'} onClose={onClose}>
      <form onSubmit={submit} className="admin-form">
        <label>
          <span>Name</span>
          <input required value={form.name} onChange={(e) => set('name', e.target.value)} />
        </label>
        <label>
          <span>Role</span>
          <input
            value={form.role}
            onChange={(e) => set('role', e.target.value)}
            placeholder="e.g. Property Consultant"
          />
        </label>
        <label>
          <span>Phone</span>
          <input value={form.phone} onChange={(e) => set('phone', e.target.value)} />
        </label>
        <label>
          <span>Photo URL</span>
          <input
            value={form.photo}
            onChange={(e) => set('photo', e.target.value)}
            placeholder="https://…"
          />
        </label>
        <label className="span-2">
          <span>Short bio</span>
          <textarea
            rows={3}
            value={form.bio}
            onChange={(e) => set('bio', e.target.value)}
            placeholder="A line or two about this team member."
          />
        </label>
        <div className="modal-actions span-2">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="button button-pink">
            {initial ? 'Save changes' : 'Add agent'}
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
