import { useEffect, useRef, useState } from 'react';
import { RESUME_URL, sections } from '../data/site';
import { useActiveSection } from '../hooks/useActiveSection';
import { Button } from './ui';

const sectionIds = sections.map((section) => section.id);

const Navbar = () => {
  const activeId = useActiveSection(sectionIds);
  const navRef = useRef<HTMLElement>(null);
  const [underline, setUnderline] = useState<{ left: number; width: number } | null>(null);

  // Slides the underline to the current section's link.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const measure = () => {
      const link = nav.querySelector<HTMLElement>('[aria-current]');
      setUnderline(link?.offsetWidth ? { left: link.offsetLeft, width: link.offsetWidth } : null);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [activeId]);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-3 focus:z-10 focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-6 px-6">
        <a href="#about" className="whitespace-nowrap text-lg font-semibold max-lg:hidden">
          Zhenbin Lin
        </a>
        <div className="flex h-full items-center gap-7 max-lg:w-full">
          <nav
            ref={navRef}
            aria-label="Sections"
            className="relative flex h-full gap-7 max-lg:grow max-lg:justify-between max-lg:gap-2 max-sm:text-[0.9375rem] max-[379px]:text-sm max-[339px]:gap-1 max-[339px]:text-[0.8125rem]"
          >
            {sections.map(({ id, name }) => (
              <a
                key={id}
                href={`#${id}`}
                className={`nav-link ${id === 'about' ? 'max-md:hidden' : ''}`}
                aria-current={activeId === id ? 'true' : undefined}
              >
                {name}
              </a>
            ))}
            {underline && (
              <span
                className="nav-underline"
                style={{ transform: `translateX(${underline.left}px)`, width: underline.width }}
              />
            )}
          </nav>
          <Button
            variant="secondary"
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="!py-1.5 max-md:hidden"
          >
            Resume
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
