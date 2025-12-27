import { useTranslation } from 'react-i18next';
import styles from './herodesc.module.css';

export function HeroDesc() {
  const { t } = useTranslation();
  return (
    <p className={`inter ${styles.desc}`}>
      {t('sectionHero.desc')}
    </p>
  );
}