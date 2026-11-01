import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import { FilterBar } from '../../components/filter/FilterBar';
import { ExperienceCard } from './ExperienceCard';
import { useFilter } from '../../hooks/useFilter';
import styles from './Experience.module.css';

export function Experience({ experience = {} }) {
  const sectionTitle = experience.sectionTitle || 'Experience';
  const sectionHeader = experience.sectionHeader || 'Professional Journey';
  const description =
    experience.sectionDescription ||
    'Practical exposure to full stack development, web technologies, and generative AI through internships and hands-on deliverables.';
  const items = experience.items || experience.blocks || [];

  const { activeTag, toggleTag, availableTags, filteredItems } = useFilter(items);

  return (
    <section id="experience" className={styles.experienceSection}>
      <SectionHeader
        eyebrow={sectionTitle}
        title={sectionHeader}
        description={description}
        align="left"
      />

      {/* Filter Bar */}
      <FilterBar
        tags={availableTags}
        activeTag={activeTag}
        onSelectTag={toggleTag}
      />

      <div className={styles.list}>
        {filteredItems.map((entry, idx) => (
          <ExperienceCard
            key={entry.company || idx}
            entry={entry}
          />
        ))}
      </div>
    </section>
  );
}
