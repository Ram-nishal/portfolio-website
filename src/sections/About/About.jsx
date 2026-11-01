import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import { HighlightGrid } from './HighlightGrid';
import { StatGrid } from './StatGrid';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './About.module.css';

export function About({ about = {} }) {
  const [ref, isRevealed] = useScrollReveal({ threshold: 0.1 });

  const sectionTitle = about.sectionTitle || 'About Me';
  const sectionHeader = about.sectionHeader || 'Who I Am';
  const description =
    about.sectionDescription ||
    'Computer Science student passionate about AI, Full Stack Development, and building modern web applications that solve real-world problems. Always looking for challenging opportunities to learn, engineer, and create impact.';
  const highlights = about.highlights || [];
  const stats = about.stats || [];

  return (
    <section id="about" ref={ref} className={styles.aboutSection}>
      <SectionHeader
        eyebrow={sectionTitle}
        title={sectionHeader}
        align="left"
      />

      {description && <p className={styles.description}>{description}</p>}

      <HighlightGrid highlights={highlights} isRevealed={isRevealed} />
      <StatGrid stats={stats} isRevealed={isRevealed} />
    </section>
  );
}
