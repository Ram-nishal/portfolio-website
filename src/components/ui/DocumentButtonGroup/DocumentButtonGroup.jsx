import React from 'react';
import { Icon } from '../../../assets/icons/Icon';
import { useTimedFill } from '../../../hooks/useTimedFill';
import styles from './DocumentButtonGroup.module.css';

function resolveDocumentLinks({ url, downloadUrl }) {
  const isLocal = (u) => u && !/^https?:\/\//i.test(u);
  if (url && downloadUrl) return { view: url, download: downloadUrl };
  if (url && !downloadUrl) return isLocal(url) ? { view: url, download: url } : { view: url, download: null };
  if (!url && downloadUrl) return isLocal(downloadUrl) ? { view: downloadUrl, download: downloadUrl } : { view: null, download: downloadUrl };
  return { view: null, download: null };
}

export function DocumentButtonGroup({
  icon = 'file-text',
  label = 'Document',
  url = '',
  downloadUrl = '',
  fileName = 'document.pdf',
  className = '',
}) {
  const { view, download } = resolveDocumentLinks({ url, downloadUrl });
  const [viewFilled, triggerView] = useTimedFill(2000);
  const [downloadFilled, triggerDownload] = useTimedFill(2000);

  // If no usable link data exists at all, render nothing
  if (!view && !download) {
    return null;
  }

  return (
    <div className={`${styles.group} ${className}`} role="group" aria-label={label}>
      {/* Segment 1: Icon + static Label */}
      <div className={styles.labelSegment}>
        <Icon name={icon} size={16} />
        <span>{label}</span>
      </div>

      {/* Segment 2: View link (eye icon) */}
      {view && (
        <a
          href={view}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.actionSegment} ${viewFilled ? styles.filled : ''}`}
          onClick={triggerView}
          title={`View ${label}`}
          aria-label={`View ${label} in new tab`}
        >
          <Icon name="eye" size={16} />
        </a>
      )}

      {/* Segment 3: Download link (download icon) */}
      {download && (
        <a
          href={download}
          download={fileName}
          className={`${styles.actionSegment} ${downloadFilled ? styles.filled : ''}`}
          onClick={triggerDownload}
          title={`Download ${label}`}
          aria-label={`Download ${label}`}
        >
          <Icon name="download" size={16} />
        </a>
      )}
    </div>
  );
}
