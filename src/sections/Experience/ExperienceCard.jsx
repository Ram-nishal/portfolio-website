import React from 'react';
import { Card } from '../../components/ui/Card/Card';
import { TagList } from '../../components/ui/TagList/TagList';
import { Description } from '../../components/ui/Description/Description';
import { DocumentButtonGroup } from '../../components/ui/DocumentButtonGroup/DocumentButtonGroup';
import { ButtonLink } from '../../components/ui/ButtonLink/ButtonLink';
import styles from './Experience.module.css';

function formatMonthYear(ym) {
  if (!ym) return '';
  const [year, month] = ym.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const mIndex = parseInt(month, 10) - 1;
  return `${months[mIndex] || month} ${year}`;
}

function formatDateRange(startDate, endDate) {
  if (!startDate) return '';
  const startStr = formatMonthYear(startDate);

  if (!endDate) {
    return `${startStr} - Present`;
  }

  if (startDate === endDate) {
    return startStr;
  }

  const endStr = formatMonthYear(endDate);
  return `${startStr} - ${endStr}`;
}

export function ExperienceCard({ entry = {} }) {
  const {
    company = '',
    role = '',
    employmentType = 'Internship',
    mode = 'Remote',
    startDate,
    endDate,
    duration,
    tags = [],
    technologies = [],
    description = '',
    document,
    certificate,
    website,
  } = entry;

  const techTags = tags.length > 0 ? tags : technologies;
  const dateStr = startDate ? formatDateRange(startDate, endDate) : duration;

  // Resolve document action
  const docData = document || (certificate ? {
    icon: 'certificate',
    label: 'Certificate',
    url: typeof certificate === 'string' ? certificate : certificate.view,
    downloadUrl: typeof certificate === 'object' ? certificate.download : '',
    fileName: `${company}_Certificate.pdf`,
  } : null);

  // Resolve website link
  const siteData = website ? (typeof website === 'string' ? {
    icon: 'world',
    label: 'Company Site',
    href: website,
    trailingIcon: 'external-link',
  } : website) : null;

  return (
    <Card variant="experience">
      {/* Header Block: 3 Rows, all left-anchored */}
      <div className={styles.headerBlock}>
        <h3 className={styles.companyName}>{company}</h3>
        <div className={styles.roleTitle}>{role}</div>
        <div className={styles.metaRow}>
          {employmentType && <span className={styles.typeBadge}>{employmentType}</span>}
          {dateStr && <span className={styles.dateRange}>{dateStr}</span>}
          {mode && <span className={styles.modeBadge}>{mode}</span>}
        </div>
      </div>

      {/* Tech Tags */}
      {techTags.length > 0 && <TagList tags={techTags} />}

      {/* Description */}
      {description && <Description text={description} />}

      {/* Action Row: Document (left) & Website (right) */}
      {(docData || siteData) && (
        <div className={styles.actionRow}>
          <div>
            {docData && (
              <DocumentButtonGroup
                icon={docData.icon || 'certificate'}
                label={docData.label || 'Certificate'}
                url={docData.url}
                downloadUrl={docData.downloadUrl}
                fileName={docData.fileName}
              />
            )}
          </div>
          <div className={styles.rightAnchor}>
            {siteData && (
              <ButtonLink
                icon={siteData.icon || 'world'}
                label={siteData.label || 'Company Site'}
                href={siteData.href}
                trailingIcon={siteData.trailingIcon || 'external-link'}
              />
            )}
          </div>
        </div>
      )}
    </Card>
  );
}
