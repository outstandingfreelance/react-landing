import styles from './Desc.module.css';
import { useTranslation } from 'react-i18next';

export function Desc() {
  const { t } = useTranslation();
  return (
    <p className={`inter ${styles.desc}`}>
      {t('sectionEverywhere.description')}
    </p>
  );
}
