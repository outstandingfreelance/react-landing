import React from 'react';
import { useTranslation } from 'react-i18next';
import styles from './Title.module.css';


export function Title() {
  const { t } = useTranslation();
  return (
    <h2 className={styles.title}>{t('sectionCTA.title')}</h2>
  );
}
