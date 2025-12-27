import styles from './title.module.css';
import { useTranslation } from 'react-i18next';

export function Title() {
  const { t } = useTranslation();
  return (
    <h2 className={styles.title}>
      {t('sectionUse.title')} <span className={styles.emphesised}>{t('sectionUse.titleExtension')}</span>
    </h2>
  );
}
