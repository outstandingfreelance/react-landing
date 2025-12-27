import React from 'react';
import { useTranslation } from 'react-i18next';
import styles from './herotitle.module.css';

export function HeroTitle() {
  const { t } = useTranslation();
  return (
    <h1 className={styles.title}>
      {t('sectionHero.title')}
    </h1>
  );
}
