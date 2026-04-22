import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/lib/site-data';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand-wrap">
            <span className="footer-logo-wrap">
              <Image
                src="/brand/basin-automated-logo-256.png"
                alt="Basin Automated logo"
                width={80}
                height={80}
                className="footer-logo"
              />
            </span>
            <div>
              <div className="footer-brand">{siteConfig.name}</div>
              <p className="footer-copy">
                Digital operations and AI systems for the Powder River Basin.
              </p>
              <p className="footer-copy subtle">
                Built for businesses that need rugged, reliable systems instead of fluff.
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="footer-heading">Explore</div>
          <div className="footer-links">
            <Link href="/">Home</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/industries/industrial">Industrial</Link>
            <Link href="/industries/home-services">Home Services</Link>
            <Link href="/industries/restaurants-hospitality">Hospitality</Link>
          </div>
        </div>

        <div>
          <div className="footer-heading">Contact</div>
          <div className="footer-copy strong-copy">{siteConfig.contactName}</div>
          <a className="footer-contact-link" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
          <a className="footer-contact-link" href={`tel:${siteConfig.phoneHref}`}>
            {siteConfig.phone}
          </a>
          <div className="footer-copy">Gillette, Wyoming</div>
          <div className="footer-copy">Serving the Powder River Basin</div>
        </div>
      </div>
    </footer>
  );
}
