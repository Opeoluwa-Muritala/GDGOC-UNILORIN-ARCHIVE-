import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link aria-label="GDGoC Build Archive home" className="brand" href="/">
        <svg
          aria-hidden="true"
          className="brand-mark"
          viewBox="0 0 36 28"
          fill="none"
        >
          <path d="M3 9.5 12.5 3l7 4.2-9.6 6.4L3 9.5Z" fill="#4285F4" />
          <path d="m12.5 3 8.2 4.8-4.3 2.8-6.9-4.2L12.5 3Z" fill="#34A853" />
          <path d="m20.7 7.8 7.5 4.4-4.4 2.8-7.4-4.4 4.3-2.8Z" fill="#FBBC04" />
          <path d="m23.8 15 4.4-2.8v5.1l-9.6 6.4v-5.2l5.2-3.5Z" fill="#EA4335" />
          <path d="m3 9.5 6.9 4.1v5.2L3 14.7V9.5Z" fill="#4285F4" />
          <path d="m9.9 13.6 6.9-4.5 7 4.2-6.9 4.5-7-4.2Z" fill="#34A853" />
        </svg>
        <span className="brand-copy">
          <span>Google Developer Groups</span>
          <small>On Campus · University of Ilorin</small>
        </span>
      </Link>
      <Link className="button button-primary header-action" href="/submit">
        Submit a project
      </Link>
    </header>
  );
}
