import React, { useState } from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import { DocumentButtonGroup } from '../../components/ui/DocumentButtonGroup/DocumentButtonGroup';
import { ButtonLink } from '../../components/ui/ButtonLink/ButtonLink';
import styles from './Education.module.css';

function LogoImage({ src, alt }) {
  const [error, setError] = useState(false);
  if (error) return null; // If image fails, hide the entire logo section

  return (
    <img
      src={src}
      alt={alt}
      className={styles.logoImage}
      onError={() => setError(true)}
      loading="lazy"
    />
  );
}

export function Education({ education = {} }) {
  const items = education.items || [];
  const title = education.title || 'EDUCATION';
  const subtitle = education.subtitle || 'Academic Background';
  const description = education.description || '';

  return (
    <section id="education" className={styles.educationSection}>
      <SectionHeader
        eyebrow={title}
        title={subtitle}
        description={description}
        align="left"
      />

      <div className={styles.list}>
        {items.map((item, idx) => {
          const hasLogo = Boolean(item.logo);

          // Resolve document / marksheet / certificate
          const docData = item.document || (item.certificate || item.marksheet ? {
            icon: item.certificate ? 'certificate' : 'file-text',
            label: item.certificate ? 'Certificate' : 'Marksheet',
            url: typeof (item.certificate || item.marksheet) === 'string'
              ? (item.certificate || item.marksheet)
              : (item.certificate || item.marksheet).view || '',
            downloadUrl: typeof (item.certificate || item.marksheet) === 'object'
              ? (item.certificate || item.marksheet).download || ''
              : '',
            fileName: `${(item.course || 'Education').split(' - ')[0]}_Certificate.pdf`,
          } : null);

          // Resolve website / location link
          const siteData = item.website || item.locationLink ? (
            typeof (item.website || item.locationLink) === 'string' ? {
              icon: item.website ? 'world' : 'pin',
              label: item.website ? 'Website' : 'Location',
              href: item.website || item.locationLink,
              trailingIcon: 'external-link',
            } : (item.website || item.locationLink)
          ) : null;

          const hasActions = Boolean(docData || siteData);

          return (
            <div key={idx} className={styles.card} tabIndex={0}>

              {/* Course name — full card width, accent heading */}
              <h3 className={styles.courseName}>{item.course}</h3>

              {/*
                Outer body:
                  - outerLeft  (85% of card, or 100% when no logo)
                      ├─ infoSection  (85% of outerLeft)
                      │     Row 1: Institution name
                      │     Row 2: Info pills
                      └─ scoreSection (15% of outerLeft)
                  - logoCol    (15% of card, only when logo is present)
              */}
              <div className={styles.outerBody}>

                {/* ── Left 85% of card ── */}
                <div className={styles.outerLeft}>

                  {/* Info section — Row 1 + Row 2 */}
                  <div className={styles.infoSection}>
                    {/* Row 1: Institution name */}
                    <div className={styles.institutionName}>{item.institution}</div>

                    {/* Row 2: Info pills */}
                    <div className={styles.pillRow}>
                      {item.level && (
                        <span className={`${styles.pill} ${styles.pillAccent}`} tabIndex={0}>
                          {item.level}
                        </span>
                      )}
                      {item.duration && (
                        <span className={styles.pill} tabIndex={0}>{item.duration}</span>
                      )}
                      {item.location && (
                        <span className={styles.pill} tabIndex={0}>{item.location}</span>
                      )}
                      {item.board && (
                        <span className={styles.pill} tabIndex={0}>{item.board}</span>
                      )}
                    </div>
                  </div>

                  {/* Score / CGPA — right 15% of outerLeft */}
                  {item.score && (
                    <div className={styles.scoreSection}>
                      <span className={styles.score}>{item.score}</span>
                    </div>
                  )}
                </div>

                {/* ── Right 15% of card — logo, only when provided ── */}
                {hasLogo && (
                  <div className={styles.logoCol}>
                    <LogoImage src={item.logo} alt={item.institution} />
                  </div>
                )}
              </div>

              {/* ── Bottom-most action row: Certificate/Marksheet (left) | Website (right) ── */}
              {/* Only rendered if at least one link is present */}
              {hasActions && (
                <div className={styles.actionRow}>
                  <div className={styles.actionLeft}>
                    {docData && (
                      <DocumentButtonGroup
                        icon={docData.icon || 'certificate'}
                        label={docData.label || 'Certificate'}
                        url={docData.url}
                        downloadUrl={docData.downloadUrl}
                        fileName={docData.fileName || 'document.pdf'}
                      />
                    )}
                  </div>
                  <div className={styles.actionRight}>
                    {siteData && (
                      <ButtonLink
                        icon={siteData.icon || 'world'}
                        label={siteData.label || 'Website'}
                        href={siteData.href}
                        trailingIcon={siteData.trailingIcon || 'external-link'}
                      />
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
