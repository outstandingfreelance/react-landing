import React from 'react';
import styles from './SectionTestimonial.module.css';
import { Title } from './Title/Title';
import { TestimonialList } from './TestimonialList/TestimonialList';


export function SectionTestimonial() {
  return (
    <section className={styles.section}>
      <Title />
      <TestimonialList />
    </section>
  );
}
