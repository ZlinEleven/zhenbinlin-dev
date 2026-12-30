import { useEffect, useState } from 'react';
import { RESUME_URL, sections } from '../data/site';
import { useActiveSection } from '../hooks/useActiveSection';

const sectionIds = sections.map((section) => section.id);

const linkClass =
  'flex h-full items-center text-muted transition-colors hover:text-navy aria-[current]:font-medium aria-[current]:text-navy';

const Navbar = () => {
  const activeId = useActiveSection(sectionIds);
  const [scrolledPastName, setScrolledPastName] = useState(false);

  useEffect(() => {
    const name = document.getElementById('page-title');
    if (!name) return;
    const observer = new IntersectionObserver(([entry]) =>
      setScrolledPastName(!entry.isIntersecting && entry.boundingClientRect.top < 0),
    );
    observer.observe(name);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-2 focus:z-10 focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-14 max-w-content items-center justify-between px-6">
        {/* Takes over from the big name once that has scrolled away. */}
        <a
          href="#top"
          className={`font-semibold transition-[opacity,visibility] duration-200 max-sm:hidden ${
            scrolledPastName ? '' : 'invisible opacity-0'
          }`}
        >
          Zhenbin Lin
        </a>
        <nav
          aria-label="Sections"
          className="flex h-full gap-7 max-sm:w-full max-sm:justify-between max-sm:gap-2 max-[379px]:text-sm"
        >
          {sections.map(({ id, name }) => (
            <a
              key={id}
              href={`#${id}`}
              className={linkClass}
              aria-current={activeId === id ? 'true' : undefined}
            >
              {name}
            </a>
          ))}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkClass} max-sm:hidden`}
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
