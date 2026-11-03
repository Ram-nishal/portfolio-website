import React from 'react';
import { ButtonLink } from '../../components/ui/ButtonLink/ButtonLink';
import { Icon } from '../../assets/icons/Icon';
import styles from './Footer.module.css';

export function Footer({
  contact = {},
  footer = {},
  personal = {},
  social = [],
  navigation = {},
}) {
  const heading = contact.heading || "Let's build something useful.";
  const message =
    contact.message ||
    "I'm always open to discussing new projects, ideas, opportunities, internships, and ways to create something meaningful.";

  const email = personal.email || 'ramnishal66@gmail.com';
  const phone = personal.phone || '+91 73387 06066';
  const cleanPhone = phone.replace(/[^\d+]/g, '');

  const year = new Date().getFullYear();
  const copyright =
    footer.copyright ||
    `© ${year} ${personal.name || 'Ram Nishal M'}. All rights reserved.`;
  const madeWith = footer.madeWith || 'Built with React & Vite';

  // Normalize social links (supports array or legacy object)
  const normalizeSocial = (data) => {
    if (!data) return [];
    if (Array.isArray(data)) {
      return data.map((item) => ({
        name: item.name || item.label || 'Social',
        url: item.url || item.href || '#',
        icon: item.icon || (item.name ? item.name.toLowerCase() : 'world'),
      }));
    }
    if (typeof data === 'object') {
      return Object.entries(data).map(([key, val]) => {
        const rawUrl = typeof val === 'string' ? val : val.url || '#';
        const formattedUrl = rawUrl.startsWith('http')
          ? rawUrl
          : `https://${rawUrl.replace(/^https?:\/\//, '')}`;
        return {
          name: key.charAt(0).toUpperCase() + key.slice(1),
          url: formattedUrl,
          icon: key.toLowerCase(),
        };
      });
    }
    return [];
  };

  const socialLinks = normalizeSocial(social);

  // Navigation items for mini navbar (exclude contact/footer)
  const rawNavItems = navigation?.items || [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Experience', id: 'experience' },
    { label: 'Education', id: 'education' },
    { label: 'Certifications', id: 'certifications' },
  ];

  const miniNavItems = rawNavItems.filter(
    (item) => item.id !== 'contact' && item.id !== 'footer'
  );

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="footer" className={styles.footerContainer}>
      {/* Anchor alias for smooth scrolling from #contact */}
      <div
        id="contact"
        style={{ position: 'relative', top: '-80px', visibility: 'hidden' }}
      />

      <div className={styles.inner}>
        {/* ─── 1st Row: 3 Columns ─── */}
        <div className={styles.footerGrid}>
          {/* 1st Column: Heading & Message */}
          <div className={styles.brandCol}>
            <h2 className={styles.heading}>{heading}</h2>
            <p className={styles.message}>{message}</p>
          </div>

          {/* 2nd Column: Phone \n Email \n Social links */}
          <div className={styles.contactCol}>
            {phone && (
              <a
                href={`tel:${cleanPhone}`}
                className={styles.contactLink}
                aria-label={`Call ${phone}`}
              >
                <Icon name="phone" size={18} className={styles.contactIcon} />
                <span>{phone}</span>
              </a>
            )}

            {email && (
              <a
                href={`mailto:${email}`}
                className={styles.contactLink}
                aria-label={`Email ${email}`}
              >
                <Icon name="mail" size={18} className={styles.contactIcon} />
                <span>{email}</span>
              </a>
            )}

            {socialLinks.length > 0 && (
              <div className={styles.socialButtonsRow}>
                {socialLinks.map((s, idx) => (
                  <ButtonLink
                    key={s.name || idx}
                    icon={s.icon}
                    label={s.name}
                    href={s.url}
                    trailingIcon="external-link"
                  />
                ))}
              </div>
            )}
          </div>

          {/* 3rd Column: Navigation (mini navbar, excluding contact) */}
          <div className={styles.navCol}>
            <div className={styles.columnTitle}>Navigation</div>
            <nav className={styles.miniNav} aria-label="Footer Navigation">
              {miniNavItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={styles.miniNavLink}
                  onClick={(e) => handleNavClick(e, item.id)}
                >
                  <Icon
                    name="chevron-down"
                    size={12}
                    className={styles.navChevron}
                  />
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* ─── 2nd Row: Bottom Bar (Copyright & Made With) ─── */}
        <div className={styles.bottomBar}>
          <div>{copyright}</div>
          <div>{madeWith}</div>
        </div>
      </div>
    </footer>
  );
}
