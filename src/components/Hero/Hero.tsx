import portrait from '../../assets/images/portrait.webp';
import { EMAIL, RESUME_URL } from '../../data/site';
import { Button } from '../ui';
import CareerTrace from './CareerTrace';

const Hero = () => {
  return (
    <section id="top" className="bg-pine text-white">
      <div className="hero mx-auto max-w-content px-6 pb-10 pt-8 sm:pt-12">
        <div className="hero-intro">
          <h1 className="hero-name">Zhenbin Lin</h1>
          <div className="mt-6 flex gap-5 max-sm:flex-col">
            <img
              src={portrait}
              alt="Portrait of Zhenbin Lin"
              width={352}
              height={352}
              className="size-24 shrink-0 rounded-lg object-cover sm:size-28"
            />
            <div>
              <p className="max-w-[29rem] text-lg leading-relaxed text-pine-tint">
                I’m a software engineer at Capital One in New York, building shared libraries and
                pipelines for event data. I’m also working on my master’s in computer science at
                Georgia Tech.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="light" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                  Read my resume
                </Button>
                <Button variant="outline" href={`mailto:${EMAIL}`}>
                  Email me
                </Button>
              </div>
            </div>
          </div>
        </div>
        <CareerTrace />
      </div>
    </section>
  );
};

export default Hero;
