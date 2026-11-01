import React from 'react';
import { Icon } from '../../../assets/icons/Icon';
import { useTimedFill } from '../../../hooks/useTimedFill';
import styles from './ButtonLink.module.css';

export function ButtonLink({
  label,
  href,
  icon,
  trailingIcon,
  variant = 'secondary',
  className = '',
  onClick,
  target,
  download,
}) {
  const [filled, triggerFill] = useTimedFill(2000);

  const handleClick = (e) => {
    triggerFill();
    if (onClick) onClick(e);
  };

  const isExternal = href && /^https?:\/\//i.test(href);
  const targetAttr = target || (isExternal ? '_blank' : undefined);
  const relAttr = isExternal ? 'noopener noreferrer' : undefined;

  const content = (
    <>
      {icon && <Icon name={icon} size={16} />}
      <span>{label}</span>
      {trailingIcon && <Icon name={trailingIcon} size={14} />}
    </>
  );

  const combinedClass = `${styles.button} ${variant === 'primary' ? styles.primary : ''} ${
    filled ? styles.filled : ''
  } ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={combinedClass}
        onClick={handleClick}
        target={targetAttr}
        rel={relAttr}
        download={download}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={combinedClass} onClick={handleClick}>
      {content}
    </button>
  );
}
