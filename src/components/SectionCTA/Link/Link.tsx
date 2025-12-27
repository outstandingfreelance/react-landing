import React from 'react';
import styles from './Link.module.css';
import { useTranslation } from 'react-i18next';


export function Link() {
  const { t } = useTranslation();
  return (
    <a className={styles.a} href="#">{t('sectionCTA.link')}</a>
  );
}
