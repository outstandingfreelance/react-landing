import styles from './togetherdesc.module.css';
import { useTranslation } from 'react-i18next';

export function TogetherDesc() {
  const { t } = useTranslation();
  return (
    <p className={`inter ${styles.desc}`}>
      {t('sectionTogether.description')}
    </p>
  );
}
