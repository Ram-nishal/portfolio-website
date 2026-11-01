import React, { useRef, useState } from 'react';
import { Brand } from './Brand';
import { NavLinks } from './NavLinks';
import { ThemeToggle } from './ThemeToggle/ThemeToggle';
import { MoreOptionsButton } from './MoreOptionsButton';
import { SidePanel } from './SidePanel/SidePanel';
import { useResponsiveNav } from '../../../hooks/useResponsiveNav';
import styles from './Navbar.module.css';

export function Navbar({ personal = {}, navigation = {}, activeSection = '' }) {
  const centerZoneRef = useRef(null);
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);

  const navItems = navigation.items || [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Experience', id: 'experience' },
    { label: 'Contact', id: 'footer' },
  ];

  const { visibleItems, overflowItems } = useResponsiveNav(navItems, centerZoneRef);

  return (
    <>
      <header className={styles.navbarContainer}>
        <div className={styles.inner}>
          {/* Left Zone: Brand Initial / Logo */}
          <div className={styles.leftZone}>
            <Brand name={personal.name} logo={navigation.logo} />
          </div>

          {/* Center Zone: Dynamic nav links with responsive collapse */}
          <nav className={styles.centerZone} ref={centerZoneRef} aria-label="Main Navigation">
            <NavLinks items={visibleItems} activeSection={activeSection} />
          </nav>

          {/* Right Zone: Theme Toggle & Hamburger */}
          <div className={styles.rightZone}>
            <ThemeToggle />
            <MoreOptionsButton
              isOpen={isSidePanelOpen}
              onClick={() => setIsSidePanelOpen((prev) => !prev)}
            />
          </div>
        </div>
      </header>

      {/* Side Panel Drawer */}
      <SidePanel
        isOpen={isSidePanelOpen}
        onClose={() => setIsSidePanelOpen(false)}
        overflowLinks={overflowItems}
        activeSection={activeSection}
      />
    </>
  );
}
