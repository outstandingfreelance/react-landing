import React from 'react';
import styles from './sectionhero.module.css';
import { HeroDesc } from './HeroDesc/HeroDesc';
import { HeroTitle } from './HeroTitle/HeroTitle';
import { HeroButton } from './HeroButton/HeroButton'
import { HeroImg } from './HeroImg/HeroImg'



export function SectionHero() {
  return (
    <section className={styles.section}>
      <HeroTitle />
      <HeroDesc />
      <HeroButton>
        Try TasKey For Free &#8594;
      </HeroButton>
      <HeroImg />
    </section>
  );
}



