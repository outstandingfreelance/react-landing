import React from 'react';
import styles from './SectionManagement.module.css';
import { ManagementTitle } from './ManagementTitle/ManagementTitle';
import { ManagementDesc } from './ManagementDesc/ManagementDesc';
import { ManagementButton } from './ManagementButton/ManagementButton';
import { ManagementImg } from './ManagementImg';



export function SectionManagement() {
  return (
    <section className={styles.section}>
      <ManagementTitle />
      <ManagementDesc />
      <ManagementButton>
        Get Started &#8594;
      </ManagementButton>
      <ManagementImg />
    </section>
  );
}
