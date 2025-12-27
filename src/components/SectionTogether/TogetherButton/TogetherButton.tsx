import styles from './togetherbutton.module.css';
import { useTranslation } from 'react-i18next';

export function TogetherButton() {
  const { t } = useTranslation();
  return (
    <button className={styles.button}>
      {t('sectionTogether.button')} &#8594;
    </button>
  );
}
