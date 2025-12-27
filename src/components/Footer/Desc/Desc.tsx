import styles from './Desc.module.css';
import { useTranslation } from 'react-i18next';

export function Desc() {
  const { t } = useTranslation();
  return (
    <>
    <img className={styles.img} src="/src/assets/img/Logo.svg" alt="" />
    <p className={`inter ${styles.desc}`}>
      {t('footer.desc')}
    </p>
    </>
  );
}
