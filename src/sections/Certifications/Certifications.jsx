import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import { Card } from '../../components/ui/Card/Card';
import { TagList } from '../../components/ui/TagList/TagList';
import { Description } from '../../components/ui/Description/Description';
import styles from '../Experience/Experience.module.css';

export function Certifications({ certifications = {} }) {
  const items = certifications.items || [];
  const title = certifications.title || 'CERTIFICATIONS';
  const subtitle = certifications.subtitle || 'Professional Certifications';
  const description = certifications.description || '';

  return (
    <section id="certifications" className={styles.experienceSection}>
      <SectionHeader
        eyebrow={title}
        title={subtitle}
        description={description}
        align="left"
      />

      <div className={styles.list}>
        {items.map((cert, idx) => (
          <Card key={idx} variant="experience">
            <div className={styles.headerBlock}>
              <h3 className={styles.companyName}>{cert.name}</h3>
              <div className={styles.roleTitle}>{cert.issuer}</div>
              <div className={styles.metaRow}>
                {cert.issued && <span className={styles.dateRange}>{cert.issued}</span>}
                {cert.level && <span className={styles.typeBadge}>{cert.level}</span>}
              </div>
            </div>
            {cert.skills && cert.skills.length > 0 && <TagList tags={cert.skills} />}
            {cert.description && <Description text={cert.description} />}
          </Card>
        ))}
      </div>
    </section>
  );
}
