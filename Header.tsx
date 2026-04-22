import Image from 'next/image';
import Link from 'next/link';
import { industryLinks, siteConfig } from '@/lib/site-data';

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Basin Automated home">
          <span className="brand-logo-wrap">
            <Image
              src="/brand/basin-automated-logo-256.png"
              alt="Basin Automated logo"
              width={56}
              height={56}
              priority
              className="brand-logo"
            />
          </span>
          <span>
            <strong>{siteConfig.name}</strong>
            <span className="brand-subtitle">{siteConfig.tagline}</span>
          </span>
        </Link>

        <nav className="main-nav" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#industries">Industries</a>
          <a href="#process">Process</a>
          <Link href="/contact">Contact</Link>
        </nav>

        <Link href="/contact" className="button button-small button-solid">
          {siteConfig.ctaPrimary}
        </Link>
      </div>

      <div className="container subnav">
        <span className="eyebrow">Sector playbooks</span>
        <div className="subnav-links">
          {industryLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
