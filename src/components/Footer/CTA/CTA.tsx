import styles from './CTA.module.css';
import { useTranslation } from 'react-i18next';

export function CTA() {
  const { t } = useTranslation();
  return (
    <div className={styles.cta}>
      <h3 className={styles.title}>{t('footer.cta.title')}</h3>
      <p className={`inter ${styles.desc}`}>{t('footer.cta.desc')}</p>
      <button className={styles.button}>{t('footer.cta.button')} &#8594;</button>
    </div>
  );
}
