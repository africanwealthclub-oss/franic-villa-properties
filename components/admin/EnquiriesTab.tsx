// Enquiries admin page content: list / view / mark read / delete.
'use client';

import { useState } from 'react';
import { loadStore } from '../../lib/store';
import type { Enquiry } from '../../lib/data';

export default function EnquiriesTab({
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
