import type { Metadata } from 'next';
import { LeadForm } from '@/components/LeadForm';
import { siteConfig } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Start a website, automation, or local SEO project with Basin Automated.',
};

export default function ContactPage() {
  return (
    <section className="section page-shell">
      <div className="container narrow-grid">
        <div className="section-heading left-aligned">
          <p className="eyebrow">Start the build</p>
          <h1>Tell us what you need to launch, fix, or automate.</h1>
          <p>
            Use this page for direct project inquiries. The included form can push leads into HubSpot and also fire a Make scenario for internal alerts.
          </p>
          <div className="direct-contact-card page-contact-card">
            <p className="eyebrow">Direct contact</p>
            <h3>{siteConfig.contactName}</h3>
            <p>
              Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or call <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a> if you want to talk through the project directly.
            </p>
          </div>
        </div>

        <LeadForm
          title="Project intake"
          description="Share a little context and Basin Automated can route this straight into the CRM and notification flow."
        />
      </div>
    </section>
  );
}
