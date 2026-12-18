import { useRef, useState, type FormEvent } from 'react';
import { ENQUIRY_URL } from '../content';

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; message: string };

const field =
  'w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-lg text-slate-ink placeholder:text-ink/35 focus:border-gold focus:outline-none focus:ring-0';

export function EnquiryForm() {
  const started = useRef(Date.now());
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch(ENQUIRY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, elapsed: Date.now() - started.current }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error ?? 'Something went wrong. Please try again.');
      setStatus({ kind: 'sent' });
    } catch (err) {
      setStatus({ kind: 'error', message: err instanceof Error ? err.message : 'Something went wrong.' });
    }
  }

  if (status.kind === 'sent') {
    return (
      <div className="border border-gold/50 bg-white p-8 md:p-10" role="status">
        <p className="font-display text-3xl text-slate-ink">Thank you.</p>
        <p className="mt-3 text-ink/75">Your enquiry is with the Birr Academy team, and we'll be in touch soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="border border-gold/50 bg-white p-8 md:p-10" noValidate={false}>
      <p className="font-display text-3xl text-slate-ink">Send an enquiry</p>
      <div className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Your name</span>
          <input name="name" required maxLength={100} autoComplete="name" placeholder="Your name *" className={field} />
        </label>
        <label className="block">
          <span className="sr-only">Email</span>
          <input name="email" type="email" required maxLength={160} autoComplete="email" placeholder="Email *" className={field} />
        </label>
        <label className="block">
          <span className="sr-only">Phone</span>
          <input name="phone" type="tel" maxLength={32} autoComplete="tel" placeholder="Phone" className={field} />
        </label>
        <label className="block">
          <span className="sr-only">Organisation name</span>
          <input name="organisation" maxLength={160} autoComplete="organization" placeholder="Organisation name" className={field} />
        </label>
      </div>
      <label className="mt-2 block">
        <span className="sr-only">Enquiry</span>
        <textarea name="enquiry" required maxLength={3000} rows={5} placeholder="Your enquiry *" className={`${field} resize-y`} />
      </label>
      {/* Honeypot: hidden from people, filled in by bots. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
      {status.kind === 'error' && <p className="mt-4 text-sm text-crest" role="alert">{status.message}</p>}
      <button type="submit" disabled={status.kind === 'sending'} className="btn-dark mt-8 disabled:opacity-60">
        {status.kind === 'sending' ? 'Sending…' : 'Send enquiry'}
      </button>
    </form>
  );
}
