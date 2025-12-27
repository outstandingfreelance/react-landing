import { useTranslation } from 'react-i18next';
import styles from './managementtitle.module.css';

export function ManagementTitle() {
  const { t } = useTranslation();
  return (
    <h2 className={styles.title}>
      {t('sectionManagement.title')}
    </h2>
  );
}
