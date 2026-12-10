// Demo store: properties, site content and enquiries live in localStorage
// (same approach as other Nosyra demos). The admin dashboard edits this
// store, and the public pages read from it, so an edit in /admin shows on
// the public pages immediately in the same browser.
'use client';

import { useCallback, useEffect, useState } from 'react';
import { seedStore, type StoreData } from './data';

export const STORE_KEY = 'fvp-store-v1';

export function loadStore(): StoreData {
  if (typeof window === 'undefined') return seedStore;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return seedStore;
    const parsed = JSON.parse(raw) as StoreData;
    if (!parsed.properties || !parsed.site || !parsed.enquiries) return seedStore;
    // Merge site content with the seed so older saved stores (without the
    // newer fields) still get the defaults.
    return {
      ...parsed,
      site: {
        ...seedStore.site,
        ...parsed.site,
        faqs: parsed.site.faqs?.length ? parsed.site.faqs : seedStore.site.faqs,
        whyPoints: parsed.site.whyPoints?.length
          ? parsed.site.whyPoints
          : seedStore.site.whyPoints,
      },
      categories: parsed.categories?.length ? parsed.categories : seedStore.categories,
      testimonials: parsed.testimonials ?? [],
      posts: parsed.posts ?? [],
      agents: parsed.agents ?? [],
    };
  } catch {
    return seedStore;
  }
}

export function saveStore(data: StoreData) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(data));
  } catch {
    // storage full or unavailable — demo keeps in-memory state
  }
}

export function useStore(): [StoreData, (next: StoreData) => void] {
  const [data, setData] = useState<StoreData>(seedStore);
  useEffect(() => {
    setData(loadStore());
  }, []);
  const update = useCallback((next: StoreData) => {
    setData(next);
    saveStore(next);
  }, []);
  return [data, update];
}

export function addEnquiry(
  data: StoreData,
  enquiry: Omit<import('./data').Enquiry, 'id' | 'date' | 'read'>,
): StoreData {
  const item = {
    ...enquiry,
    id: `e${Date.now()}`,
    date: new Date().toISOString(),
    read: false,
  };
  return { ...data, enquiries: [item, ...data.enquiries] };
}
