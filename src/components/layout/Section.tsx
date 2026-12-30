import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

/** Title in the left column, content in the right. The title stays in view while you read. */
const Section = ({ id, title, children }: SectionProps) => {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="page-grid scroll-mt-14 border-t border-line py-14"
    >
      <h2 id={`${id}-heading`} className="self-start text-2xl font-semibold lg:sticky lg:top-24">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
};

export default Section;
