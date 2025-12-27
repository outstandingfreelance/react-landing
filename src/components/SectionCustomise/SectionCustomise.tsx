import React from 'react';
import styles from './sectioncustomise.module.css';
import { Img } from './Img';
import {Button} from './Button/Button';
import { Title } from './Title/Title';
import { Desc } from './Desc/Desc';

export function SectionCustomise() {
  return (
    <>
    <section className={styles.section}>

      <Img />
      <Title />
      <Desc />
      <Button />
    </section>
    </>
  );
}
