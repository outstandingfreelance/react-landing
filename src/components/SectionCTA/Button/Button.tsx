import React from 'react';
import styles from './Button.module.css';
import { useTranslation } from 'react-i18next';


export function Button() {
  const { t } = useTranslation();
  return (
    <button className={styles.button}>{t('sectionCTA.button')}</button>
  );
}
