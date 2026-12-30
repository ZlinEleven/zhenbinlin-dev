import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  subtitle: string;
  /** Pale background, so white cards stand out on it. */
  tinted?: boolean;
  children: ReactNode;
}

const Section = ({ id, title, subtitle, tinted = false, children }: SectionProps) => {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-16 ${tinted ? 'bg-ground' : ''}`}
    >
      <div className="mx-auto max-w-content px-6 py-16 sm:py-24">
        <h2 id={`${id}-heading`} className="text-4xl font-bold tracking-tight">
          {title}
        </h2>
        <p className="mt-2 max-w-prose text-lg text-muted">{subtitle}</p>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
};

export default Section;
