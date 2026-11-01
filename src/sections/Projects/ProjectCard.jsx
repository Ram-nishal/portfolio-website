import React from 'react';
import { Card } from '../../components/ui/Card/Card';
import { PhotoCard } from '../../components/ui/PhotoCard/PhotoCard';
import { TagList } from '../../components/ui/TagList/TagList';
import { Description } from '../../components/ui/Description/Description';
import { ButtonLink } from '../../components/ui/ButtonLink/ButtonLink';
import { Icon } from '../../assets/icons/Icon';
import styles from './Projects.module.css';

export function ProjectCard({ project = {} }) {
  const {
    header,
    title,
    pinned,
    tags = [],
    description,
    photo = {},
    image,
    buttons = [],
    github,
    demo,
  } = project;

  const projectTitle = header || title || 'Project';
  const photoSrc = photo.src || image || '';

  // Extract or synthesize repository & demo buttons
  const repoBtn = buttons.find(b => b.label === 'Repository') || (github ? {
    icon: 'git-branch',
    label: 'Repository',
    href: github,
    trailingIcon: 'external-link',
  } : null);

  const demoBtn = buttons.find(b => b.label === 'Live Demo') || (demo ? {
    icon: 'rocket',
    label: 'Live Demo',
    href: demo,
    trailingIcon: 'external-link',
  } : null);

  return (
    <Card variant="project">
      {/* Pinned Ribbon Bookmark Notch */}
      {pinned && (
        <div className={styles.pinnedRibbon}>
          <Icon name="pin" size={12} />
          <span>Pinned</span>
        </div>
      )}

      {/* Row 1: Photo with hover-zoom and title-fallback */}
      <PhotoCard
        src={photoSrc}
        alt={projectTitle}
        shape="rectangle"
        fallbackText={projectTitle}
      />

      {/* Row 2: Project Name in Accent Color */}
      <h3 className={styles.cardTitle}>{projectTitle}</h3>

      {/* Row 3: Tech Tags */}
      {tags.length > 0 && <TagList tags={tags} />}

      {/* Row 4: Justified Description */}
      {description && <Description text={description} justify={true} />}

      {/* Row 5: Action Link Buttons */}
      {(repoBtn || demoBtn) && (
        <div className={styles.buttonRow}>
          <div>
            {repoBtn && (
              <ButtonLink
                icon={repoBtn.icon || 'git-branch'}
                label={repoBtn.label || 'Repository'}
                href={repoBtn.href}
                trailingIcon={repoBtn.trailingIcon || 'external-link'}
              />
            )}
          </div>
          <div>
            {demoBtn && (
              <ButtonLink
                icon={demoBtn.icon || 'rocket'}
                label={demoBtn.label || 'Live Demo'}
                href={demoBtn.href}
                trailingIcon={demoBtn.trailingIcon || 'external-link'}
              />
            )}
          </div>
        </div>
      )}
    </Card>
  );
}
