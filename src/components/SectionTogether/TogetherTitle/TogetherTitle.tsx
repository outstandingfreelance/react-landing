import styles from './togethertitle.module.css';
import { useTranslation } from 'react-i18next';

export function TogetherTitle() {
  const { t } = useTranslation();
  return (
    <h2 className={styles.title}>
      {t('sectionTogether.title')}
    </h2>
  );
}
