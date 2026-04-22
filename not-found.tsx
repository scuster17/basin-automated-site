import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section page-shell">
      <div className="container narrow-grid centered-copy">
        <p className="eyebrow">Not found</p>
        <h1>That page does not exist.</h1>
        <p>Head back to the homepage or jump into the contact form.</p>
        <div className="hero-actions compact-actions centered-actions">
          <Link className="button button-solid" href="/">
            Back to home
          </Link>
          <Link className="button button-ghost" href="/contact">
            Contact Basin Automated
          </Link>
        </div>
      </div>
    </section>
  );
}
