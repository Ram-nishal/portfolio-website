import React from 'react';
import { Card } from '../Card/Card';
import { PhotoCard } from '../PhotoCard/PhotoCard';
import { TagList } from '../TagList/TagList';
import { Description } from '../Description/Description';
import { ButtonLink } from '../ButtonLink/ButtonLink';

export function ContentRenderer({ blocks = [] }) {
  if (!blocks || !blocks.length) return null;

  return (
    <>
      {blocks.map((block, index) => {
        if (!block) return null;

        if (block.type === 'card') {
          return (
            <Card key={index} variant={block.variant || 'default'} className={block.className}>
              {block.photo && (
                <PhotoCard
                  src={block.photo.src}
                  alt={block.photo.alt || block.header}
                  shape={block.photo.shape}
                  fallbackText={block.header}
                />
              )}
              {block.header && <h3 style={{ color: 'var(--text-accent)' }}>{block.header}</h3>}
              {block.tags && <TagList tags={block.tags} />}
              {block.description && <Description text={block.description} />}
              {block.buttons && (
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {block.buttons.map((btn, bIdx) => (
                    <ButtonLink key={bIdx} {...btn} />
                  ))}
                </div>
              )}
              {block.children && <ContentRenderer blocks={block.children} />}
            </Card>
          );
        }

        if (block.type === 'photo') {
          return <PhotoCard key={index} {...block} />;
        }

        if (block.type === 'tags') {
          return <TagList key={index} tags={block.tags} />;
        }

        if (block.type === 'description') {
          return <Description key={index} text={block.text} justify={block.justify} />;
        }

        if (block.type === 'button') {
          return <ButtonLink key={index} {...block} />;
        }

        return null;
      })}
    </>
  );
}
