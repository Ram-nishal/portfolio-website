import React from 'react';
import { RoleRotator } from './RoleRotator';
import { ScrollCue } from './ScrollCue';
import { ButtonLink } from '../../components/ui/ButtonLink/ButtonLink';
import { DocumentButtonGroup } from '../../components/ui/DocumentButtonGroup/DocumentButtonGroup';
import styles from './Hero.module.css';

export function Hero({ hero = {}, personal = {} }) {
  const greeting = hero.greeting || "Hello, I'm";
  const name = hero.name || personal.name || 'Ram Nishal M';
  const roles = hero.roles || personal.roles || ['Full Stack Developer', 'Java Developer', 'ServiceNow Developer'];
  const description = hero.description || personal.description || '';
  const photo = hero.photo || { shape: 'circle', src: '' };
  const resume = hero.resume;
  const cv = hero.cv;
  const buttons = hero.buttons || [{ label: 'Contact Me', href: '#footer' }];

  // Only render the photo column when a real image src is provided
  const hasPhoto = Boolean(photo.src && photo.src.trim() !== '');

  return (
    <section id="hero" className={styles.heroSection}>
      <div className={`${styles.container} ${!hasPhoto ? styles.containerNoPhoto : ''}`}>
        {/* Left Column: Text & Actions */}
        <div className={styles.textCol}>
          <div className={styles.greeting}>{greeting}</div>
          <h1 className={styles.name}>{name}</h1>
          <div className={styles.roleWrapper}>
            <RoleRotator roles={roles} />
          </div>
          {description && <p className={styles.description}>{description}</p>}

          <div className={styles.actionRow}>
            {/* Primary Action Buttons */}
            {buttons.map((btn, idx) => (
              <ButtonLink
                key={idx}
                label={btn.label}
                href={btn.href}
                variant={idx === 0 ? 'primary' : 'secondary'}
              />
            ))}

            {/* Document Action Groups (Resume & CV) */}
            {resume && (
              <DocumentButtonGroup
                icon={resume.icon || 'file-text'}
                label={resume.label || 'Resume'}
                url={resume.url}
                downloadUrl={resume.downloadUrl}
                fileName={resume.fileName}
              />
            )}
            {cv && (
              <DocumentButtonGroup
                icon={cv.icon || 'file-cv'}
                label={cv.label || 'CV'}
                url={cv.url}
                downloadUrl={cv.downloadUrl}
                fileName={cv.fileName}
              />
            )}
          </div>
        </div>

        {/* Right Column: Photo with Accent Ring — only rendered when image exists */}
        {hasPhoto && (
          <div className={styles.photoCol}>
            <div className={styles.photoWrapper}>
              <img
                src={photo.src}
                alt={name}
                className={styles.heroPhoto}
                loading="eager"
              />
            </div>
          </div>
        )}
      </div>

      <ScrollCue targetId="about" />
    </section>
  );
}
