import styles from './pricingsdesc.module.css';
import { useTranslation } from 'react-i18next';

export function PricingsDesc() {
  const { t } = useTranslation();
  return (
    <p className={`inter ${styles.desc}`}>
      {t('sectionPricings.description')}
    </p>
  );
}
