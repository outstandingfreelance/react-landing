import React from 'react';
import styles from './sectiontogether.module.css';
import { TogetherButton } from './TogetherButton/TogetherButton';
import { TogetherDesc } from './TogetherDesc/TogetherDesc';
import { TogetherTitle } from './TogetherTitle/TogetherTitle';

export function SectionTogether() {
  return (
    <>
      <section className={styles.section}>
        <TogetherTitle />
        <TogetherDesc />
        <TogetherButton />
      </section>

    </>
  );
}
