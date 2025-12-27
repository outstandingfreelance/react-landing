import React from 'react';
import styles from './Footer.module.css';
import { Desc } from './Desc/Desc';
import { Nav } from './Nav/Nav';
import { CTA } from './CTA/CTA';
import { Links } from './Links/Links';

export function Footer() {
  return (
      <footer className={styles.footer}>
        <div>
          <Desc />
          <Nav />
          <CTA />
        </div>
        <Links />
      </footer>
  );
}
