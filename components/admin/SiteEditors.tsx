// Contact info editor for /admin/contact. Saves only its own slice of the
// site content into the same localStorage store, so the public pages keep
// showing the edited content exactly as before.
//
// Hero, FAQ and Why choose us are NOT editable from the admin (per the
// user's Dec 10 correction): those homepage sections stay as static content
// drawn from the seeded site copy.
'use client';

import { FormEvent, useEffect, useState } from 'react';
import { loadStore } from '../../lib/store';

type Props = {
  data: ReturnType<typeof loadStore>;
  setData: (next: ReturnType<typeof loadStore>) => void;
};

function useSavedFlag() {
  const [saved, setSaved] = useState(false);
  function flash() {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  }
  return { saved, flash };
}

function SavedBadge({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <span className="admin-saved" role="status">
      ✓ Saved — live on the site
    </span>
  );
}

export function ContactForm({ data, setData }: Props) {
  const [phone, setPhone] = useState(data.site.phone);
  const [email, setEmail] = useState(data.site.enquiryEmail);
  const [instagram, setInstagram] = useState(data.site.instagram);
  const [location, setLocation] = useState(data.site.location);
  const { saved, flash } = useSavedFlag();

  useEffect(() => {
    setPhone(data.site.phone);
    setEmail(data.site.enquiryEmail);
    setInstagram(data.site.instagram);
    setLocation(data.site.location);
  }, [data.site.phone, data.site.enquiryEmail, data.site.instagram, data.site.location]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const digits = phone.replace(/\D/g, '');
    setData({
      ...data,
      site: {
        ...data.site,
        phone,
        enquiryEmail: email,
        instagram,
        location,
        phoneHref: digits ? `tel:${digits}` : data.site.phoneHref,
      },
    });
    flash();
  }

  return (
    <section className="admin-card">
      <div className="admin-card-head">
        <div>
          <h2>Contact info</h2>
          <p>Phone, email, Instagram and location shown across the website.</p>
        </div>
        <SavedBadge show={saved} />
      </div>
      <form onSubmit={submit} className="admin-form">
        <label>
          <span>Phone number</span>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} />
        </label>
        <label>
          <span>Email</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          <span>Location</span>
          <input value={location} onChange={(e) => setLocation(e.target.value)} />
        </label>
        <label className="span-2">
          <span>Instagram URL</span>
          <input value={instagram} onChange={(e) => setInstagram(e.target.value)} />
        </label>
        <div className="modal-actions span-2">
          <button type="submit" className="button button-pink">
            Save contact info
          </button>
        </div>
      </form>
    </section>
  );
}
