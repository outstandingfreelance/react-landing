import styles from './PricingsTitle.module.css';
import { useTranslation } from 'react-i18next';

export function PricingsTitle() {
  const { t } = useTranslation();
  return (
    <h2 className={styles.title}>
      {t('sectionPricings.title')} <span className={styles.emphesised}>{t('sectionPricings.titlePlan')}</span>
    </h2>
  );
}
