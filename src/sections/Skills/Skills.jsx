import React, { useRef } from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import { SkillCategoryCard } from './SkillCategoryCard';
import { useBalancedColumns } from './useBalancedColumns';
import styles from './Skills.module.css';

export function Skills({ skills = {} }) {
  const containerRef = useRef(null);

  const sectionTitle = skills.sectionTitle || 'Skills';
  const sectionHeader = skills.sectionHeader || 'What I Work With';
  const description =
    skills.sectionDescription || 'A mix of languages, frameworks, and tools I reach for regularly.';
  const categories = skills.categories || [];

  const { columnAssignments, setCardRef } = useBalancedColumns(categories, containerRef);

  return (
    <section id="skills" className={styles.skillsSection}>
      <SectionHeader
        eyebrow={sectionTitle}
        title={sectionHeader}
        description={description}
        align="left"
      />

      <div className={styles.columnsContainer} ref={containerRef}>
        {columnAssignments.map((col, colIdx) => (
          <div key={colIdx} className={styles.column}>
            {col.map((cat) => (
              <SkillCategoryCard
                key={cat.name}
                category={cat}
                cardRef={(el) => setCardRef(cat.name, el)}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
