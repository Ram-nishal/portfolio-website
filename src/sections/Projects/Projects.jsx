import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader/SectionHeader';
import { FilterBar } from '../../components/filter/FilterBar';
import { ProjectCard } from './ProjectCard';
import { useFilter } from '../../hooks/useFilter';
import { pinnedRowTemplate, distributeRows } from './useProjectLayout';
import styles from './Projects.module.css';

export function Projects({ projects = {} }) {
  const sectionTitle = projects.sectionTitle || 'Projects';
  const sectionHeader = projects.sectionHeader || "Things I've Built";
  const description =
    projects.sectionDescription ||
    'A collection of projects exploring machine learning, full stack architecture, and practical engineering solutions.';
  const items = projects.items || projects.blocks || [];

  const { activeTag, toggleTag, availableTags, filteredItems } = useFilter(items);

  // Split filtered items into pinned and unpinned
  const pinnedItems = filteredItems.filter((p) => p.pinned);
  const unpinnedItems = filteredItems.filter((p) => !p.pinned);

  // Generate row layouts
  const pinnedTemplates = pinnedRowTemplate(pinnedItems.length);
  const autoTemplates = distributeRows(unpinnedItems.length, 4);

  // Helper to slice array into row buckets
  const makeRows = (list, templates) => {
    const rows = [];
    let currentIndex = 0;
    templates.forEach((count) => {
      rows.push(list.slice(currentIndex, currentIndex + count));
      currentIndex += count;
    });
    return rows;
  };

  const pinnedRows = makeRows(pinnedItems, pinnedTemplates);
  const autoRows = makeRows(unpinnedItems, autoTemplates);

  return (
    <section id="projects" className={styles.projectsSection}>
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

      <div className={styles.rowsContainer}>
        {/* Pinned Rows (stretch to fill full row width) */}
        {pinnedRows.map((row, rIdx) => (
          <div key={`pinned-${rIdx}`} className={styles.pinnedRow}>
            {row.map((project, pIdx) => (
              <ProjectCard key={project.header || project.title || pIdx} project={project} />
            ))}
          </div>
        ))}

        {/* Automatic Inverted Pyramid Rows (fractional width, or full width if lone card) */}
        {autoRows.map((row, rIdx) => (
          <div
            key={`auto-${rIdx}`}
            className={`${styles.automaticRow} ${row.length === 1 ? styles.loneRow : ''}`}
          >
            {row.map((project, pIdx) => (
              <ProjectCard key={project.header || project.title || pIdx} project={project} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
