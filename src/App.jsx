import React from 'react';
import { ThemeProvider } from './theme/ThemeProvider';
import { ScrollProgress } from './components/layout/ScrollProgress/ScrollProgress';
import { Navbar } from './components/layout/Navbar/Navbar';
import { Hero } from './sections/Hero/Hero';
import { About } from './sections/About/About';
import { Skills } from './sections/Skills/Skills';
import { Projects } from './sections/Projects/Projects';
import { Experience } from './sections/Experience/Experience';
import { Education } from './sections/Education/Education';
import { Certifications } from './sections/Certifications/Certifications';
import { Footer } from './sections/Footer/Footer';
import { useActiveSection } from './hooks/useActiveSection';
import content from './data/content.json';

const SECTION_IDS = [
  'hero',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'certifications',
  'footer',
];

function PortfolioApp() {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <div className="portfolio-app">
      <ScrollProgress />
      <Navbar
        personal={content.personal}
        navigation={content.navigation}
        activeSection={activeSection}
      />
      <main>
        <Hero hero={content.hero} personal={content.personal} />
        <About about={content.about} />
        <Skills skills={content.skills} />
        <Projects projects={content.projects} />
        <Experience experience={content.experience} />
        <Education education={content.education} />
        <Certifications certifications={content.certifications} />
      </main>
      <Footer
        contact={content.contact}
        footer={content.footer}
        personal={content.personal}
        social={content.social}
        navigation={content.navigation}
      />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}

export default App;
