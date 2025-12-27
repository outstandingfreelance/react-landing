import React from 'react';
import { useTranslation } from 'react-i18next';
import styles from './Nav.module.css';


export function Nav() {
  const { t } = useTranslation();
  return (
    <nav className={styles.nav}>
      <div className={styles.navContainer}>
        <h3 className={styles.listTitle}>{t('footer.nav.product.title')}</h3>
        <ul className={styles.navList}>
          <li className={styles.navItem} >{t('footer.nav.product.items.0')}</li>
          <li className={styles.navItem} >{t('footer.nav.product.items.1')}</li>
          <li className={styles.navItem} >{t('footer.nav.product.items.2')}</li>
        </ul>
        <h3 className={styles.listTitle}>{t('footer.nav.resources.title')}</h3>
        <ul className={styles.navList}>
          <li className={styles.navItem} >{t('footer.nav.resources.items.0')}</li>
          <li className={styles.navItem} >{t('footer.nav.resources.items.1')}</li>
          <li className={styles.navItem} >{t('footer.nav.resources.items.2')}</li>
        </ul>
        <h3 className={styles.listTitle}>{t('footer.nav.company.title')}</h3>
        <ul className={styles.navList}>
          <li className={styles.navItem} >{t('footer.nav.company.items.0')}</li>
          <li className={styles.navItem}>{t('footer.nav.company.items.1')}</li>
          <li className={styles.navItem}>{t('footer.nav.company.items.2')}</li>
        </ul>
      </div>
    </nav>
  );
}
