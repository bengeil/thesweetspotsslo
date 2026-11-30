"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/#socials", label: "Socials" },
  { href: "/music", label: "Music" },
] as const;

function Item({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const current = href === pathname;

  return (
    <Link href={href} aria-current={current ? "page" : undefined}>
      {label}
    </Link>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="top-bar">
        <Link href="/" className="logo">
          <Image
            src="/BandLogo.png"
            alt="The Sweet Spots"
            width={1057}
            height={255}
            priority
          />
          <p>R&amp;B / Soul / Funk</p>
        </Link>

        <div className="top-bar-center">
          <Image
            src="/BandLogo.png"
            alt=""
            width={1057}
            height={255}
            priority
            className="top-bar-logo"
          />
        </div>

        <nav className="desktop-nav" aria-label="Site">
          {links.map((link) => (
            <Item key={link.href} {...link} />
          ))}
        </nav>

        <details className="nav-dropdown">
          <summary className="nav-dropdown-toggle">
            <span>Menu</span>
            <span className="hamburger" aria-hidden="true" />
          </summary>
          <nav className="nav-dropdown-menu" aria-label="Site">
            {links.map((link) => (
              <Item key={link.href} {...link} />
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
