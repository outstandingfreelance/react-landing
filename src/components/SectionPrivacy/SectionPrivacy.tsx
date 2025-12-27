import React from 'react';
import styles from './SectionPrivacy.module.css';
import { Title } from './Title/Title';
import { Desc } from './Desc/Desc';
import { Button } from './Button/Button';

export function SectionPrivacy() {
  return (
    <section className={styles.section}>
      <Title />
      <Desc />
      <Button />
    </section>
  );
}
