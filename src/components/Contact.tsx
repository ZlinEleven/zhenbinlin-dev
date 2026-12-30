import { useEffect, useRef, useState, type FormEvent } from 'react';
import { EMAIL, LINKEDIN_URL } from '../data/site';
import { Section } from './layout';
import { Button } from './ui';

const FORM_ENDPOINT = 'https://getform.io/f/77d35fe9-c101-4db8-8498-a98838ad1e30';
const COPIED_MESSAGE_MS = 2000;

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const copyTimeoutRef = useRef<number>();

  useEffect(() => () => window.clearTimeout(copyTimeoutRef.current), []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = window.setTimeout(() => setCopied(false), COPIED_MESSAGE_MS);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setFormStatus('loading');

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('Form submission failed');
      setFormStatus('success');
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-x-12 gap-y-12 lg:grid-cols-2">
        <div>
          <p className="max-w-prose text-lg leading-relaxed">
            I’m always happy to talk about data infrastructure, internships, or a project you’re
            working on. Email is the quickest way to reach me, and I’m on{' '}
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-link">
              LinkedIn
            </a>{' '}
            too.
          </p>
          <p className="mt-8">
            <a href={`mailto:${EMAIL}`} className="text-link break-words text-xl font-semibold sm:text-2xl">
              {EMAIL}
            </a>
          </p>
          <Button variant="secondary" className="mt-5" onClick={handleCopyEmail}>
            {copied ? 'Email copied' : 'Copy email'}
          </Button>
          <span className="sr-only" aria-live="polite">
            {copied ? 'Email copied to clipboard' : ''}
          </span>
        </div>

        {formStatus === 'success' ? (
          <div role="status">
            <p className="text-xl font-semibold">Message sent</p>
            <p className="mt-2 text-muted">Thanks for reaching out. I’ll reply within 48 hours.</p>
            <Button variant="secondary" className="mt-6" onClick={() => setFormStatus('idle')}>
              Send another message
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="field-label">
                Name
              </label>
              <input id="name" className="field" type="text" name="name" autoComplete="name" required />
            </div>
            <div>
              <label htmlFor="email" className="field-label">
                Email
              </label>
              <input id="email" className="field" type="email" name="email" autoComplete="email" required />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="field-label">
                Message
              </label>
              <textarea id="message" className="field" rows={5} name="message" required />
            </div>

            {formStatus === 'error' && (
              <p className="text-red-700 sm:col-span-2" role="alert">
                Your message didn’t send. Try again, or email me directly at {EMAIL}.
              </p>
            )}

            <Button type="submit" className="justify-self-start" disabled={formStatus === 'loading'}>
              {formStatus === 'loading' ? 'Sending…' : 'Send message'}
            </Button>
          </form>
        )}
      </div>
    </Section>
  );
};

export default Contact;
