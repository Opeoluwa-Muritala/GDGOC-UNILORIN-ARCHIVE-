import Link from "next/link";
import Image from "next/image";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link aria-label="GDGoC Build Archive home" className="brand" href="/">
        <Image
          src="/gdgoc.png"
          alt="GDGoC Build Archive"
          width={131}
          height={64}
          className="brand-logo"
        />
      </Link>
      <Link className="button button-primary header-action" href="/submit">
        Submit a project
      </Link>
    </header>
  );
}
