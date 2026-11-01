import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import { Card } from '../../components/ui/Card/Card';
import { Description } from '../../components/ui/Description/Description';
import styles from '../Experience/Experience.module.css';

export function Education({ education = {} }) {
  const items = education.items || [];
  const title = education.title || 'EDUCATION';
  const subtitle = education.subtitle || 'Academic Background';
  const description = education.description || '';

  return (
    <section id="education" className={styles.experienceSection}>
      <SectionHeader
        eyebrow={title}
        title={subtitle}
        description={description}
        align="left"
      />

      <div className={styles.list}>
        {items.map((item, idx) => (
          <Card key={idx} variant="experience">
            <div className={styles.headerBlock}>
              {/* Qualification in top accent title position */}
              <h3 className={styles.companyName}>{item.course}</h3>
              {/* Institution name in subtitle position */}
              <div className={styles.roleTitle}>{item.institution}</div>
              <div className={styles.metaRow}>
                {item.duration && <span className={styles.dateRange}>{item.duration}</span>}
                {item.location && <span className={styles.modeBadge}>{item.location}</span>}
                {item.board && <span className={styles.typeBadge}>{item.board}</span>}
              </div>
            </div>
            {item.description && <Description text={item.description} />}
          </Card>
        ))}
      </div>
    </section>
  );
}
