import React from 'react';
import styles from './SectionApps.module.css';
import { Title } from './Title/Title';
import { Desc } from './Desc/Desc';
import { Button } from './Button/Button';


export function SectionApps() {
  return (
    <section className={styles.section}>
      <Title />
      <Desc />
      <Button />
    </section>
  );
}
