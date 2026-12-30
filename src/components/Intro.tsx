import portrait from '../assets/images/portrait.webp';
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from '../data/site';
import { Button } from './ui';

const Intro = () => {
  return (
    <section id="top" className="page-grid pb-14 pt-10 sm:pt-12">
      <img
        src={portrait}
        alt="Portrait of Zhenbin Lin"
        width={352}
        height={352}
        className="size-28 rounded-xl object-cover lg:size-40"
      />
      <div>
        <h1 id="page-title" className="text-5xl font-semibold tracking-tight sm:text-6xl">
          Zhenbin Lin
        </h1>
        <p className="mt-5 max-w-[36rem] text-xl leading-relaxed text-muted sm:text-[1.375rem]">
          I’m a software engineer at Capital One in New York, and I’m working on my master’s at
          Georgia Tech. Before this I interned at Amazon, Capital One, and Angi.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button href={RESUME_URL} target="_blank" rel="noopener noreferrer">
            Read my resume
          </Button>
          <div className="flex gap-6">
            <a href={`mailto:${EMAIL}`} className="text-link">
              Email
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-link">
              LinkedIn
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-link">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;
