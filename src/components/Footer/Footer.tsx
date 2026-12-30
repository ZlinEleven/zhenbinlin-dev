import { GITHUB_URL, INSTAGRAM_URL, LINKEDIN_URL, RESUME_URL, SOURCE_URL } from '../../data/site';

const links = [
  { name: 'LinkedIn', href: LINKEDIN_URL },
  { name: 'GitHub', href: GITHUB_URL },
  { name: 'Instagram', href: INSTAGRAM_URL },
  { name: 'Resume', href: RESUME_URL },
  { name: 'Source code for this site', href: SOURCE_URL },
];

const lastUpdated = new Date(__BUILD_TIME__).toLocaleDateString('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'America/New_York',
});

const Footer = () => {
  return (
    <footer className="bg-pine-deep text-pine-tint">
      <div className="mx-auto flex max-w-content flex-wrap items-baseline justify-between gap-x-12 gap-y-4 px-6 py-10">
        <ul className="flex flex-wrap gap-x-7 gap-y-3">
          {links.map(({ name, href }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-pine-tint/40 underline-offset-4 hover:text-white hover:decoration-white"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
        <p>Last updated {lastUpdated}</p>
      </div>
    </footer>
  );
};

export default Footer;
