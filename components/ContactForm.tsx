'use client';

import { useState, FormEvent } from 'react';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
      budget: (form.elements.namedItem('budget') as HTMLSelectElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement)
        .value,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) {
        setErrorMsg(json.error || 'Something went wrong. Please try again.');
        setStatus('error');
        return;
      }

      setStatus('success');
      form.reset();
    } catch {
      setErrorMsg('Something went wrong. Please try again.');
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="bp-card rounded-2xl p-10 text-center animate-rise">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-azure-500/15 text-azure-400">
          &#10003;
        </div>
        <h3 className="mt-5 font-display text-xl font-semibold text-steel-100">
          Message sent
        </h3>
        <p className="mt-2 font-body text-sm text-steel-400">
          Thanks for reaching out — I&apos;ll reply to your email within a
          day or two.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="link-draw mt-6 font-mono text-xs uppercase tracking-widest text-azure-500"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bp-card rounded-2xl p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" required placeholder="Jane Cooper" />
        <Field
          label="Email"
          name="email"
          type="email"
          required
          placeholder="jane@business.com"
        />
        <Field
          label="Phone (optional)"
          name="phone"
          type="tel"
          placeholder="(555) 123-4567"
        />
        <div>
          <label
            htmlFor="budget"
            className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-steel-500"
          >
            Budget range
          </label>
          <select
            id="budget"
            name="budget"
            className="w-full rounded-lg border border-ink-line bg-ink px-4 py-3 font-body text-sm text-steel-200 outline-none transition-colors focus:border-azure-500"
          >
            <option value="">Select a range</option>
            <option value="$400 — Starter">$400 — Starter</option>
            <option value="$600 — Growth">$600 — Growth</option>
            <option value="$900 — Premium">$900 — Premium</option>
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="message"
          className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-steel-500"
        >
          Tell me about your business
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="What does your business do, and what do you need from a website?"
          className="w-full resize-none rounded-lg border border-ink-line bg-ink px-4 py-3 font-body text-sm text-steel-200 outline-none transition-colors focus:border-azure-500"
        />
      </div>

      {status === 'error' && (
        <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 font-body text-sm text-red-300">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary mt-7 w-full rounded-full bg-blue-gradient px-6 py-3.5 font-mono text-xs uppercase tracking-widest text-white shadow-glow-sm transition-transform duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'loading' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-steel-500"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg border border-ink-line bg-ink px-4 py-3 font-body text-sm text-steel-200 outline-none transition-colors focus:border-azure-500"
      />
    </div>
  );
}
