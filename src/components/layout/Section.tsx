import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
  /** Classes for the full-bleed background. */
  className?: string;
}

const Section = ({ id, title, children, className = '' }: SectionProps) => {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`scroll-mt-14 ${className}`.trim()}>
      <div className="mx-auto max-w-content px-6 py-20 sm:py-24">
        <h2 id={`${id}-heading`} className="section-title mb-12">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
};

export default Section;
