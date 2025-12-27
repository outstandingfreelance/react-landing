import React from 'react';
import styles from './Title.module.css';


export function Title() {
  return (
    <h2 className={styles.title}>
      Our <span className={styles.emphesised}>sponsors</span>
    </h2>
  );
}
