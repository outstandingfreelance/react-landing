import styles from './button.module.css';
import { useTranslation } from 'react-i18next';

export function Button() {
  const { t } = useTranslation();
  return (
    <button className={styles.button}>
      {t('sectionUse.button')}
    </button>
  );
}
