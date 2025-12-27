import { useTranslation } from 'react-i18next';
import styles from './Desc.module.css';


export function Desc() {
  const { t } = useTranslation();
  return (
    <p className={`inter ${styles.desc}`}>{t('sectionApps.desc')}</p>
  );
}
