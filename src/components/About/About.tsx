import portrait from '../../assets/images/portrait.webp';
import { RESUME_URL } from '../../data/site';
import { Button } from '../ui';

const About = () => {
  return (
    <section id="about" className="scroll-mt-16">
      <div className="mx-auto grid min-h-[min(calc(100svh-4rem),44rem)] max-w-content content-center items-center gap-x-16 gap-y-10 px-6 py-14 md:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <p className="text-xl font-medium text-navy">Hi, my name is</p>
          <h1 className="mt-1 text-[3.25rem] font-bold leading-none tracking-tight sm:text-7xl lg:text-[5.5rem]">
            Zhenbin Lin
          </h1>
          <p className="mt-7 max-w-[36rem] text-xl leading-relaxed text-muted">
            I build distributed systems that scale, from SageMaker evaluation pipelines at Amazon to
            payments microservices at Capital One.
          </p>
          <ul className="mt-5 space-y-1 font-medium">
            <li>Software Engineer @ Capital One</li>
            <li>MS CS @ Georgia Tech (in progress)</li>
            <li>BS CS @ Stony Brook (Magna Cum Laude)</li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={RESUME_URL} target="_blank" rel="noopener noreferrer">
              View resume
            </Button>
            <Button variant="secondary" href="#experience">
              View experience
            </Button>
          </div>
        </div>
        <img
          src={portrait}
          alt="Zhenbin Lin in a navy blazer and white shirt"
          width={720}
          height={720}
          className="portrait size-44 rounded-full object-cover max-md:order-first max-md:ml-2 md:size-64 lg:size-[22rem]"
        />
      </div>
    </section>
  );
};

export default About;
