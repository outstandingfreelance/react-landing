import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './NavBar.module.css';


export function NavBar() {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };


  return (
    <nav className={styles.nav}>
      <img className={styles.logo} src="/src/assets/img/Logo.svg" alt="whitespace company logo" />

      <button className={`${styles.burger} ${isMenuOpen ? '':  styles.burgerInactive}`}
        onClick={toggleMenu}
      >
      </button>

      <div className={`${styles.linksContainer} ${isMenuOpen ? styles.burgerInactive : ''}`}>
        <ul className={styles.linksList}>
          <li className={styles.linksItem}><a href="#">{t('header.nav.products')}</a></li>
          <li className={styles.linksItem}><a href="#">{t('header.nav.solutions')}</a></li>
          <li className={styles.linksItem}><a href="#">{t('header.nav.resources')}</a></li>
          <li className={styles.linksItem}><a href="#">{t('header.nav.pricing')}</a></li>
        </ul>

        <button className={`${styles.burgerClose} `}
          onClick={toggleMenu}
        ></button>
      </div>

      <ul className={`${styles.buttonsList}`}>
        <li><a className={styles.yellowButton} href="#">{t('header.nav.login')}</a></li>
        <li><a className={styles.buttonsItem} href="#">{t('header.nav.tryFree')}</a></li>
      </ul>
    </nav>
  );
}
