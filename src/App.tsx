import { useState } from 'react';
import Navbar from './components/Navbar';
import Intro from './components/Intro';
import Experience from './components/Experience/Experience';
import Projects from './components/Projects';
import Education from './components/Education/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import type { Skill } from './data/skills';

function App() {
  const [activeSkill, setActiveSkill] = useState<Skill | null>(null);

  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto max-w-content px-6">
        <Intro />
        <Experience activeSkill={activeSkill} onSkillChange={setActiveSkill} />
        <Projects activeSkill={activeSkill} />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
