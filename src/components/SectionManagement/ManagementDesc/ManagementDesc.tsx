import { useTranslation } from 'react-i18next';
import styles from './managementdesc.module.css';

export function ManagementDesc() {
  const { t } = useTranslation();
  return (
    <>
      <p className={`inter ${styles.desc}`}>
        {t('sectionManagement.desc')}
      </p>
    </>
  );
}
