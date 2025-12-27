import styles from './Title.module.css';
import { useTranslation } from 'react-i18next';

export function Title() {
  const { t } = useTranslation();
  return (
    <h2 className={styles.title}>
      {t('sectionPrivacy.title')} <span className={styles.emphesised}>{t('sectionPrivacy.titleData')}</span>
    </h2>
  );
}
