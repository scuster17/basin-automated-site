'use client';

import { useMemo, useState } from 'react';

type FormState = {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  industry: string;
  service: string;
  message: string;
  faxNumber: string;
};

const initialState: FormState = {
  fullName: '',
  email: '',
  company: '',
  phone: '',
  industry: '',
  service: '',
  message: '',
  faxNumber: '',
};

type LeadFormProps = {
  title?: string;
  description?: string;
  compact?: boolean;
};

export function LeadForm({
  title = 'Tell us what needs to work better.',
  description = 'We will turn your website into a cleaner acquisition and operations system.',
  compact = false,
}: LeadFormProps) {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const buttonLabel = useMemo(() => {
    if (status === 'loading') return 'Sending…';
    if (status === 'success') return 'Request received';
    return 'Request a build consult';
  }, [status]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...form,
          pageUri: window.location.href,
          pageName: document.title,
        }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error || 'The request could not be sent.');
      }

      setStatus('success');
      setMessage('Thanks. Your request was sent and the automation pipeline is ready to pick it up.');
      setForm(initialState);
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Something went wrong.');
    }
  }

  function updateField<Key extends keyof FormState>(key: Key, value: FormState[Key]) {
    if (status !== 'loading') {
      setStatus('idle');
      setMessage('');
    }

    setForm((current) => ({ ...current, [key]: value }));
  }

  return (
    <div className={`lead-form-shell ${compact ? 'compact' : ''}`}>
      <div className="lead-form-copy">
        <p className="eyebrow">Start the conversation</p>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <form className="lead-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Full name
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={(event) => updateField('fullName', event.target.value)}
              placeholder="Shawn Custer"
              required
            />
          </label>

          <label>
            Work email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={(event) => updateField('email', event.target.value)}
              placeholder="you@company.com"
              required
            />
          </label>

          <label>
            Company
            <input
              type="text"
              name="company"
              value={form.company}
              onChange={(event) => updateField('company', event.target.value)}
              placeholder="Basin Automated"
              required
            />
          </label>

          <label>
            Phone
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={(event) => updateField('phone', event.target.value)}
              placeholder="(307) 000-0000"
            />
          </label>

          <label>
            Industry
            <select
              name="industry"
              value={form.industry}
              onChange={(event) => updateField('industry', event.target.value)}
              required
            >
              <option value="">Select one</option>
              <option value="Industrial">Industrial</option>
              <option value="Home Services">Home Services</option>
              <option value="Restaurants & Hospitality">Restaurants & Hospitality</option>
              <option value="Other local business">Other local business</option>
            </select>
          </label>

          <label>
            What do you need?
            <select
              name="service"
              value={form.service}
              onChange={(event) => updateField('service', event.target.value)}
              required
            >
              <option value="">Choose a priority</option>
              <option value="Website rebuild">Website rebuild</option>
              <option value="Landing page + lead gen">Landing page + lead gen</option>
              <option value="Programmatic SEO">Programmatic SEO</option>
              <option value="Internal app or dashboard">Internal app or dashboard</option>
              <option value="CRM and automation setup">CRM and automation setup</option>
            </select>
          </label>
        </div>

        <label>
          Project brief
          <textarea
            name="message"
            rows={compact ? 4 : 5}
            value={form.message}
            onChange={(event) => updateField('message', event.target.value)}
            placeholder="What are you trying to fix, launch, or automate?"
            required
          />
        </label>

        <div className="honey-field" aria-hidden="true">
          <label>
            Fax number
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              name="faxNumber"
              value={form.faxNumber}
              onChange={(event) => updateField('faxNumber', event.target.value)}
            />
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" className="button button-solid" disabled={status === 'loading'}>
            {buttonLabel}
          </button>
          <p className="microcopy">
            Submissions can be sent into HubSpot and an optional Make webhook at the same time.
          </p>
        </div>

        {message ? (
          <p className={`form-status ${status === 'error' ? 'error' : 'success'}`}>{message}</p>
        ) : null}
      </form>
    </div>
  );
}
