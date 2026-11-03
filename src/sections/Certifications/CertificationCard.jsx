import React, { useState } from 'react';
import { TagList } from '../../components/ui/TagList/TagList';
import { DocumentButtonGroup } from '../../components/ui/DocumentButtonGroup/DocumentButtonGroup';
import { ButtonLink } from '../../components/ui/ButtonLink/ButtonLink';
import { Icon } from '../../assets/icons/Icon';
import styles from './Certifications.module.css';

function CertImage({ src, alt }) {
  const [hasError, setHasError] = useState(false);
  if (!src || hasError) return null;

  return (
    <div className={styles.imageContainer}>
      <img
        src={src}
        alt={alt}
        className={styles.certLogo}
        onError={() => setHasError(true)}
        loading="lazy"
      />
    </div>
  );
}

export function CertificationCard({ cert = {} }) {
  const {
    name = '',
    title = '',
    issuer = '',
    level = '',
    issued = '',
    skills = [],
    tags = [],
    description = '',
    image = '',
    logo = '',
    document,
    certificate,
    website = '',
    credential = '',
    pinned = false,
  } = cert;

  const certName = name || title || 'Certificate';
  const certImage = image || logo;

  // Build tags for 2nd Row: level/issued + skills/tags
  const allTags = [
    ...(level ? [level] : []),
    ...(issued ? [issued] : []),
    ...(tags.length > 0 ? tags : skills),
  ];

  // Resolve document / certificate link for 4th Row Left
  const docData = document || (certificate ? {
    icon: 'certificate',
    label: 'Certificate',
    url: typeof certificate === 'string' ? certificate : certificate.view || '',
    downloadUrl: typeof certificate === 'object' ? certificate.download || '' : '',
    fileName: `${certName.replace(/\s+/g, '_')}_Certificate.pdf`,
  } : null);

  // Resolve website / credential link for 4th Row Right
  const rawSite = website || credential;
  const siteData = rawSite ? (
    typeof rawSite === 'string' ? {
      icon: 'world',
      label: 'Website',
      href: rawSite.startsWith('http') ? rawSite : `https://${rawSite}`,
      trailingIcon: 'external-link',
    } : rawSite
  ) : null;

  const hasImage = Boolean(certImage);
  const hasValidDoc = Boolean(docData && (docData.url || docData.downloadUrl));
  const hasValidSite = Boolean(siteData && siteData.href);
  const hasActions = hasValidDoc || hasValidSite;

  return (
    <div
      className={`${styles.card} ${pinned ? styles.cardPinned : ''}`}
      tabIndex={0}
    >
      {/* Pinned Bookmark Ribbon */}
      {pinned && (
        <div className={styles.pinnedRibbon} title="Pinned Certification">
          <Icon name="pin" size={12} />
          <span>Pinned</span>
        </div>
      )}

      {/* ─── 1st Row: Certificate Name ─── */}
      <div className={styles.titleRow}>
        <h3 className={styles.certName}>{certName}</h3>
      </div>

      {/* ─── 2nd Row: Issuing Institution / Tag Pills / Image ─── */}
      <div className={styles.metaRow}>
        {/* Left Column: Institution & Tags */}
        <div
          className={`${styles.metaLeft} ${
            hasImage ? styles.metaLeftWithImage : styles.metaLeftFull
          }`}
        >
          {/* Issuing institution */}
          {issuer && <div className={styles.issuer}>{issuer}</div>}

          {/* Tag pills */}
          {allTags.length > 0 && (
            <div className={styles.tagRow}>
              <TagList tags={allTags} />
            </div>
          )}
        </div>

        {/* Right Column: Image (rendered only if image is present) */}
        {hasImage && (
          <div className={styles.metaRight}>
            <CertImage src={certImage} alt={issuer || certName} />
          </div>
        )}
      </div>

      {/* ─── 3rd Row: Description (justified align, only rendered if any) ─── */}
      {description && (
        <div className={styles.descriptionRow}>
          <p className={styles.descriptionText}>{description}</p>
        </div>
      )}

      {/* ─── 4th Row: Links (only rendered if any link exists) ─── */}
      {hasActions && (
        <div className={styles.actionRow}>
          {/* Left corner: Certificate Button Group (only render if any) */}
          <div className={styles.actionLeft}>
            {hasValidDoc && (
              <DocumentButtonGroup
                icon={docData.icon || 'certificate'}
                label={docData.label || 'Certificate'}
                url={docData.url}
                downloadUrl={docData.downloadUrl}
                fileName={docData.fileName || `${certName}_Certificate.pdf`}
              />
            )}
          </div>

          {/* Right corner: Website Button Link (only render if any) */}
          <div className={styles.actionRight}>
            {hasValidSite && (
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
}
