import React from 'react';
import styles from './SectionEverywhere.module.css';
import {Title} from './Title/Title';
import {Desc} from './Desc/Desc';
import {Button} from './Button/Button';

export function SectionEverywhere() {
  return (
    <section className={styles.section}>
      <Title />
      <Desc />
      <Button />
    </section>
  );
}
