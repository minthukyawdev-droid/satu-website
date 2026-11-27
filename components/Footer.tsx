import Link from "next/link";
import { nav, site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-rule" aria-hidden="true">
        <span />
      </div>
      <p className="footer-name">{site.name}</p>
      <p className="footer-tagline">{site.tagline}</p>
      <nav className="footer-nav" aria-label="Footer">
        {nav.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <p className="footer-note">Sample photographs and text, ready to replace.</p>
    </footer>
  );
}
