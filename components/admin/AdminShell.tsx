// Flat admin shell: icon-only sidebar on desktop, bottom tab bar on mobile.
// No public site header or footer is rendered anywhere under /admin.
// Used by app/admin/layout.tsx, so every /admin/* page shares it.
//
// Session: the demo login is stored in localStorage (not sessionStorage) so
// it survives reloads and new tabs, and all admin navigation uses Next.js
// <Link> (client-side) so the shell never remounts and the login page can
// never flash back when a menu item is clicked.
'use client';

import { FormEvent, ReactNode, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LOGO_SRC } from '../../lib/logo';
import { DEMO_EMAIL, DEMO_PASSWORD, ADMIN_SESSION_KEY } from '../../lib/admin-auth';
import { useStore } from '../../lib/store';

type MenuItem = { href: string; label: string; icon: string };

// Flat menu, one list, no group headings. Icon-only on desktop.
const MENU: MenuItem[] = [
  { href: '/admin', label: 'Overview', icon: 'overview' },
  { href: '/admin/properties', label: 'Properties', icon: 'properties' },
  { href: '/admin/enquiries', label: 'Enquiries', icon: 'enquiries' },
  { href: '/admin/blog', label: 'Blog', icon: 'blog' },
  { href: '/admin/categories', label: 'Categories', icon: 'categories' },
  { href: '/admin/contact', label: 'Contact info', icon: 'contact' },
  { href: '/admin/settings', label: 'Settings', icon: 'settings' },
];

// Mobile bottom tabs: the most-used items + More for the rest.
const TABS: MenuItem[] = [
  { href: '/admin', label: 'Overview', icon: 'overview' },
  { href: '/admin/properties', label: 'Properties', icon: 'properties' },
  { href: '/admin/enquiries', label: 'Enquiries', icon: 'enquiries' },
];

const MORE_ITEMS: MenuItem[] = [
  { href: '/admin/blog', label: 'Blog', icon: 'blog' },
  { href: '/admin/categories', label: 'Categories', icon: 'categories' },
  { href: '/admin/contact', label: 'Contact info', icon: 'contact' },
  { href: '/admin/settings', label: 'Settings', icon: 'settings' },
];

const TITLES: Record<string, string> = {
  '/admin': 'Overview',
  '/admin/properties': 'Properties',
  '/admin/enquiries': 'Enquiries',
  '/admin/blog': 'Blog',
  '/admin/categories': 'Categories',
  '/admin/contact': 'Contact info',
  '/admin/settings': 'Settings',
};

function MenuIcon({ name }: { name: string }) {
  const common = {
    width: 20,
    height: 20,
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
    case 'blog':
      return (
        <svg {...common}>
          <path d="M6 3h9l4 4v14H6z" />
          <path d="M14 3v5h5" />
          <path d="M9 12h6M9 16h6" />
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
    case 'external':
      return (
        <svg {...common}>
          <path d="M14 4h6v6" />
          <path d="M20 4L11 13" />
          <path d="M19 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1h5" />
        </svg>
      );
    case 'logout':
      return (
        <svg {...common}>
          <path d="M9 21H6a2 2 0 01-2-2V5a2 2 0 012-2h3" />
          <path d="M16 17l5-5-5-5" />
          <path d="M21 12H9" />
        </svg>
      );
    case 'more':
      return (
        <svg {...common}>
          <circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none" />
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
  const [checked, setChecked] = useState(false);
  const [email, setEmail] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [loginError, setLoginError] = useState('');
  const [moreOpen, setMoreOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    try {
      // localStorage survives reloads and new tabs; a session saved under the
      // old sessionStorage key is migrated once so nobody is signed out by
      // the change.
      if (localStorage.getItem(ADMIN_SESSION_KEY) === '1') {
        setAuthed(true);
      } else if (sessionStorage.getItem(ADMIN_SESSION_KEY) === '1') {
        localStorage.setItem(ADMIN_SESSION_KEY, '1');
        sessionStorage.removeItem(ADMIN_SESSION_KEY);
        setAuthed(true);
      }
    } catch {
      // storage unavailable — demo keeps the login form
    }
    setChecked(true);
  }, []);

  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      try {
        localStorage.setItem(ADMIN_SESSION_KEY, '1');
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
      localStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // ignore
    }
    setAuthed(false);
    setMoreOpen(false);
    router.push('/admin');
  }

  // Until the stored session has been checked, show a neutral loading state
  // — never the login form — so a hard load can never flash the logo page.
  if (!checked) {
    return (
      <main className="admin-loading" aria-busy="true">
        <span>Loading admin…</span>
      </main>
    );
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
      <aside className="admin-sidebar" aria-label="Admin menu">
        <div className="admin-side-brand">
          <img src={LOGO_SRC} alt="Franic Villa Properties" />
        </div>
        <nav className="admin-menu">
          {MENU.map((item) => {
            const active = pathname === item.href;
            const showDot = item.icon === 'enquiries' && newCount > 0;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? 'admin-menu-active' : ''}
                aria-current={active ? 'page' : undefined}
                aria-label={item.label}
                title={item.label}
                data-label={item.label}
              >
                <MenuIcon name={item.icon} />
                {showDot && <span className="nav-dot" aria-label={`${newCount} new enquiries`} />}
              </Link>
            );
          })}
        </nav>
        <div className="admin-side-bottom">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View live site"
            title="View live site"
            data-label="View live site"
          >
            <MenuIcon name="external" />
          </a>
          <button
            type="button"
            onClick={signOut}
            aria-label="Sign out"
            title="Sign out"
            data-label="Sign out"
          >
            <MenuIcon name="logout" />
          </button>
        </div>
      </aside>
      <div className="admin-content">
        <header className="admin-topbar">
          <h1>{TITLES[pathname] ?? 'Admin'}</h1>
          <span className="admin-topbar-right">
            <span className="admin-user">Admin</span>
            <span className="admin-demo-pill">Demo</span>
          </span>
        </header>
        <main className="admin-main">{children}</main>
      </div>

      <nav className="admin-tabsbar" aria-label="Admin menu">
        {TABS.map((item) => {
          const active = pathname === item.href;
          const showDot = item.icon === 'enquiries' && newCount > 0;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={active ? 'admin-tab-active' : ''}
              aria-current={active ? 'page' : undefined}
            >
              <span className="admin-tab-icon">
                <MenuIcon name={item.icon} />
                {showDot && <span className="nav-dot" aria-label={`${newCount} new enquiries`} />}
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setMoreOpen(true)}
          aria-expanded={moreOpen}
          aria-label="More admin pages"
        >
          <span className="admin-tab-icon">
            <MenuIcon name="more" />
          </span>
          <span>More</span>
        </button>
      </nav>

      {moreOpen && (
        <div className="admin-more-backdrop" aria-hidden="true" onClick={() => setMoreOpen(false)} />
      )}
      <div
        className={`admin-more-sheet${moreOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="More admin pages"
      >
        <div className="admin-more-handle" aria-hidden="true" />
        <p className="admin-more-title">More</p>
        {MORE_ITEMS.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setMoreOpen(false)}>
            <MenuIcon name={item.icon} />
            <span>{item.label}</span>
          </Link>
        ))}
        <a href="/" target="_blank" rel="noopener noreferrer" onClick={() => setMoreOpen(false)}>
          <MenuIcon name="external" />
          <span>View live site</span>
        </a>
        <button type="button" onClick={signOut}>
          <MenuIcon name="logout" />
          <span>Sign out</span>
        </button>
        <button
          type="button"
          className="admin-more-close"
          onClick={() => setMoreOpen(false)}
          aria-label="Close menu"
        >
          Close
        </button>
      </div>
    </div>
  );
}
