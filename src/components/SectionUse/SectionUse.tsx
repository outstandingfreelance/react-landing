import React from 'react';
import styles from './sectionuse.module.css';
import { Title } from './Title/Title';
import { Desc } from './Desc/Desc';
import { Button } from './Button/Button';
import { Img } from './Img/Img';

export function SectionUse() {
  return (
    <section className={styles.section}>
      <Title />
      <Desc />
      <Button />
      <Img />
    </section>
  );
}
