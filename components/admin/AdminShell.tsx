// Flat admin shell: sidebar on the left, content area on the right.
// No public site header or footer is rendered anywhere under /admin.
// Used by app/admin/layout.tsx, so every /admin/* page shares it.
'use client';

import { FormEvent, ReactNode, useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { LOGO_SRC } from '../../lib/logo';
import { DEMO_EMAIL, DEMO_PASSWORD, ADMIN_SESSION_KEY } from '../../lib/admin-auth';
import { useStore } from '../../lib/store';

type MenuItem = { href: string; label: string; icon: string };

// Flat menu, one list, no group headings — small type, fits one screen.
const MENU: MenuItem[] = [
  { href: '/admin', label: 'Overview', icon: 'overview' },
  { href: '/admin/properties', label: 'Properties', icon: 'properties' },
  { href: '/admin/enquiries', label: 'Enquiries', icon: 'enquiries' },
  { href: '/admin/testimonials', label: 'Testimonials', icon: 'testimonials' },
  { href: '/admin/blog', label: 'Blog', icon: 'blog' },
  { href: '/admin/agents', label: 'Agents', icon: 'agents' },
  { href: '/admin/categories', label: 'Categories', icon: 'categories' },
  { href: '/admin/contact', label: 'Contact info', icon: 'contact' },
  { href: '/admin/settings', label: 'Settings', icon: 'settings' },
];

const TITLES: Record<string, string> = {
  '/admin': 'Overview',
  '/admin/properties': 'Properties',
  '/admin/enquiries': 'Enquiries',
  '/admin/testimonials': 'Testimonials',
  '/admin/blog': 'Blog',
  '/admin/agents': 'Agents',
  '/admin/categories': 'Categories',
  '/admin/contact': 'Contact info',
  '/admin/settings': 'Settings',
};

function MenuIcon({ name }: { name: string }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  switch (name) {
    case 'overview':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      );
    case 'properties':
      return (
        <svg {...common}>
          <path d="M3 11l9-7 9 7" />
          <path d="M5 10v10h14V10" />
        </svg>
      );
    case 'contact':
      return (
        <svg {...common}>
          <path d="M5 4h4l2 5-2.5 1.5a12 12 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
        </svg>
      );
    case 'testimonials':
      return (
        <svg {...common}>
          <path d="M10 8H6a3 3 0 00-3 3v5h5v-4H6.5A1.5 1.5 0 016 10.5V8h4z" />
          <path d="M21 8h-4a3 3 0 00-3 3v5h5v-4h-1.5a1.5 1.5 0 01-.5-1.5V8h4z" />
        </svg>
      );
    case 'blog':
      return (
        <svg {...common}>
          <path d="M6 3h9l4 4v14H6z" />
          <path d="M14 3v5h5" />
          <path d="M9 12h6M9 16h6" />
        </svg>
      );
    case 'agents':
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3.5 20a5.5 5.5 0 0111 0" />
          <circle cx="17" cy="9" r="2.4" />
          <path d="M15.5 14.5a4.5 4.5 0 015 3.5" />
        </svg>
      );
    case 'categories':
      return (
        <svg {...common}>
          <path d="M4 4h7l9 9-7 7-9-9z" />
          <circle cx="8.5" cy="8.5" r="1.4" />
        </svg>
      );
    case 'settings':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2.8l1 2.4 2.6-.6 1.5 2.1 2.6.7-.6 2.6 1.8 2-1.8 2 .6 2.6-2.6.7-1.5 2.1-2.6-.6-1 2.4-1-2.4-2.6.6-1.5-2.1-2.6-.7.6-2.6-1.8-2 1.8-2-.6-2.6 2.6-.7 1.5-2.1 2.6.6z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      );
  }
}

export default function AdminShell({ children }: { children: ReactNode }) {
  const [data] = useStore();
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [loginError, setLoginError] = useState('');
  const [sideOpen, setSideOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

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
    setSideOpen(false);
    router.push('/admin');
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
      <aside className={`admin-sidebar${sideOpen ? ' open' : ''}`} aria-label="Admin menu">
        <div className="admin-side-brand">
          <img src={LOGO_SRC} alt={data.site.siteName} />
          <span>{data.site.siteName}</span>
        </div>
        <nav className="admin-menu">
          {MENU.map((item) => {
            const active = pathname === item.href;
            const count =
              item.icon === 'properties'
                ? String(data.properties.length)
                : item.icon === 'enquiries' && newCount > 0
                  ? `${newCount} new`
                  : undefined;
            return (
              <a
                key={item.href}
                href={item.href}
                className={active ? 'admin-menu-active' : ''}
                aria-current={active ? 'page' : undefined}
                onClick={() => setSideOpen(false)}
              >
                <MenuIcon name={item.icon} />
                <span>{item.label}</span>
                {count && <span className="tab-count">{count}</span>}
              </a>
            );
          })}
        </nav>
        <div className="admin-side-bottom">
          <a href="/" target="_blank" rel="noopener noreferrer">
            View live site <span aria-hidden="true">↗</span>
          </a>
          <button type="button" onClick={signOut}>
            Sign out
          </button>
        </div>
      </aside>
      {sideOpen && (
        <div
          className="admin-side-backdrop"
          aria-hidden="true"
          onClick={() => setSideOpen(false)}
        />
      )}
      <div className="admin-content">
        <header className="admin-topbar">
          <button
            type="button"
            className="admin-menu-btn"
            onClick={() => setSideOpen(!sideOpen)}
            aria-label={sideOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={sideOpen}
          >
            <span />
            <span />
            <span />
          </button>
          <h1>{TITLES[pathname] ?? 'Admin'}</h1>
          <span className="admin-topbar-right">
            <span className="admin-user">Admin</span>
            <span className="admin-demo-pill">Demo</span>
          </span>
        </header>
        <main className="admin-main">{children}</main>
      </div>
    </div>
  );
}
