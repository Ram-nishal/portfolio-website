import React from 'react';
import { ButtonLink } from '../../components/ui/ButtonLink/ButtonLink';
import styles from './Footer.module.css';

export function Footer({ contact = {}, footer = {}, personal = {}, social = {} }) {
  const email = personal.email || 'ramnishal66@gmail.com';
  const heading = contact.heading || "Let's build something useful.";
  const message =
    contact.message ||
    "I'm always open to discussing new projects, ideas, opportunities, internships, and ways to create something meaningful.";
  const year = new Date().getFullYear();
  const copyright = footer.copyright || `© ${year} ${personal.name || 'Ram Nishal M'}. All rights reserved.`;
  const madeWith = footer.madeWith || 'Built with React & Vite';

  const socialLinks = [
    { label: 'GitHub', href: social.github ? `https://${social.github.replace(/^https?:\/\//, '')}` : 'https://github.com/Ram-nishal', icon: 'git-branch' },
    { label: 'LinkedIn', href: social.linkedin ? `https://${social.linkedin.replace(/^https?:\/\//, '')}` : 'https://linkedin.com', icon: 'world' },
  ];

  return (
    <footer id="footer" className={styles.footerContainer}>
      {/* Anchor alias for smooth scrolling from #contact */}
      <div id="contact" style={{ position: 'relative', top: '-80px', visibility: 'hidden' }} />

      <div className={styles.inner}>
        <div className={styles.contactGrid}>
          <div>
            <h2 className={styles.heading}>{heading}</h2>
            <p className={styles.message}>{message}</p>
          </div>

          <div className={styles.contactLinks}>
            <div>
              <a href={`mailto:${email}`} className={styles.emailLink}>
                {email}
              </a>
            </div>
            <div className={styles.socialRow}>
              {socialLinks.map((s, idx) => (
                <ButtonLink
                  key={idx}
                  label={s.label}
                  href={s.href}
                  icon={s.icon}
                  trailingIcon="external-link"
                />
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <div>{copyright}</div>
          <div>{madeWith}</div>
        </div>
      </div>
    </footer>
  );
}
