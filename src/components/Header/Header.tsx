import React from 'react';
import styles from './Header.module.css';
import {NavBar} from "./NavBar/NavBar";

export function Header() {
  return (
    <header className={`inter ${styles.header}`}>
      <NavBar />
    </header>
  );
}
