import { RESUME_URL, sections } from '../data/site';
import { useActiveSection } from '../hooks/useActiveSection';

const sectionIds = sections.map((section) => section.id);

const linkClass =
  'flex h-full items-center border-b-2 border-transparent text-pine-tint transition-colors hover:text-white aria-[current]:border-white aria-[current]:text-white';

const Navbar = () => {
  const activeId = useActiveSection(sectionIds);

  return (
    <header className="sticky top-0 z-50 bg-pine text-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-3 focus:z-10 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-14 max-w-content items-center justify-between px-6">
        <a href="#top" className="font-semibold max-md:hidden">
          Zhenbin Lin
        </a>
        <nav
          aria-label="Sections"
          className="nav-links flex h-full gap-7 text-[0.9375rem] font-medium max-md:w-full max-md:justify-between max-md:gap-2"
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
            className={`${linkClass} max-md:hidden`}
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
